// ============================================================
// NimbusCart Storefront — shared client-side helpers.
// A real, minimal e-commerce frontend, purpose-built for Case File 09
// (Selenium automation students need genuine, stable DOM elements to
// locate and automate — every id/class here is a deliberate, stable
// automation target).
// ============================================================
const API_BASE = "";

function getToken(){ return localStorage.getItem("nimbuscart_token"); }
function setToken(token){ localStorage.setItem("nimbuscart_token", token); }
function clearToken(){ localStorage.removeItem("nimbuscart_token"); }
function requireAuth(){
  if(!getToken()){ window.location.href = "/shop/login.html"; }
}
function showError(el, message){ el.textContent = message; el.classList.add("show"); }
function hideError(el){ el.classList.remove("show"); el.textContent = ""; }
function showSuccess(el, message){ el.textContent = message; el.classList.add("show"); }

async function apiFetch(path, options){
  options = options || {};
  options.headers = Object.assign({ "Content-Type": "application/json" }, options.headers || {});
  const token = getToken();
  if(token) options.headers["Authorization"] = "Bearer " + token;
  const res = await fetch(API_BASE + path, options);
  let json = null;
  try{ json = await res.json(); }catch(e){ json = null; }
  return { ok: res.ok, status: res.status, body: json };
}
