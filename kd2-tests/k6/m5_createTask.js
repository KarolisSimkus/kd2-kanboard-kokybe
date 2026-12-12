// M5 Laiko elgsena - JSON-RPC createTask atsako laikas
// k6 run -e VUS=10 -e TOKEN=<token> -e PROJECT_ID=1 k6/m5_createTask.js --summary-export=evidence/m5_10vu_s1.json --out csv=evidence/m5_10vu_s1.csv
import http from 'k6/http';
import { sleep } from 'k6';
import encoding from 'k6/encoding';
import { Rate } from 'k6/metrics';

const BASE = __ENV.BASE || 'http://localhost:8080';
const VUS = parseInt(__ENV.VUS || '10', 10);
const PID = parseInt(__ENV.PROJECT_ID || '1', 10);
const AUTH = 'Basic ' + encoding.b64encode(`jsonrpc:${__ENV.TOKEN}`);

const rpcErrors = new Rate('rpc_errors');

export const options = {
  scenarios: {
    warmup: { executor: 'constant-vus', vus: VUS, duration: '60s', gracefulStop: '0s', tags: { phase: 'warmup' } },
    measure: { executor: 'constant-vus', vus: VUS, duration: '300s', startTime: '60s', tags: { phase: 'measure' } },
  },
  thresholds: {
    'http_req_duration{phase:measure}': ['p(95)<=1000'],
    'rpc_errors{phase:measure}': ['rate<=0.01'],
    'http_reqs{phase:measure}': ['count>=1000'],
  },
  summaryTrendStats: ['avg', 'med', 'p(95)', 'max'],
};

export default function () {
  const payload = JSON.stringify({
    jsonrpc: '2.0',
    id: __ITER,
    method: 'createTask',
    params: { title: `k6 VU${__VU} it${__ITER}`, project_id: PID },
  });
  const res = http.post(`${BASE}/jsonrpc.php`, payload, {
    headers: { 'Content-Type': 'application/json', Authorization: AUTH },
  });
  let ok = res.status === 200;
  if (ok) {
    try {
      const b = res.json();
      ok = !b.error && Number.isInteger(b.result) && b.result > 0;
    } catch (e) {
      ok = false;
    }
  }
  rpcErrors.add(!ok);
  sleep(1);
}
