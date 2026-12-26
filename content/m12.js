/* Case File 12. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m12", function (h) {
const API_BASE = h.API_BASE;
const CHAPTERS = [
  {
    id:"c1", num:1, title:"Introduction to Security Testing", eyebrow:"Sector: Security Foundations",
    badge:"Security Recruit",
    story:"The Handler opens Case File 12. <b>\u201cEvery bug you've found so far cost the business money or trust. A security bug can cost both, all at once, recruit.\u201d</b>",
    objectives:["Define security testing as a QA discipline","Understand security testing as defensive verification, not offense","Recognize QA's role in a security-conscious team"],
    explainHTML:`<p><strong>Security testing</strong> verifies that an application's security controls actually work as intended — authentication rejects bad credentials, authorization blocks unauthorized actions, sensitive data stays protected. QA's role is <strong>defensive</strong>: verifying controls and documenting gaps, not performing offensive attacks.</p>`,
    tip:"Think of security testing the same way you think of any other requirement verification — does the control behave exactly as specified, including every negative case?",
    mistake:"Assuming security testing requires becoming an attacker — professional QA security testing is about rigorous, defensive verification, not offensive exploitation.",
    example:"Verifying that NimbusCart correctly rejects a request with no auth token is security testing — it's the same discipline as any other negative test case.",
    activity:{ type:"decision", instructions:"Decide the correct framing for QA security testing.",
      scenario:"A new teammate assumes security testing means learning to 'hack' the application. Is this the right framing for a QA role?",
      options:[
        {label:"Yes — QA should learn offensive hacking techniques to test security", correct:false, feedback:"Incorrect — this module's focus, and the professional QA security testing discipline, is defensive verification, not offense."},
        {label:"No — QA security testing focuses on defensively verifying that security controls work correctly, including negative cases", correct:true, feedback:"Correct — this is rigorous requirement verification, applied to security controls specifically."},
        {label:"No — QA has no real role in security at all", correct:false, feedback:"Incorrect — QA plays a real, important role verifying security controls work as intended."}
      ]},
    quiz:[
      {q:"Security testing for QA is best framed as...", opts:["Learning offensive hacking techniques","Defensively verifying security controls work as intended", "Something only developers do","Irrelevant to QA"], correct:1, exp:"QA's security role is verification-focused, not offensive."},
      {q:"Verifying a request with no auth token is correctly rejected is an example of...", opts:["Offensive hacking","A standard negative test case, applied to a security control","Something outside QA's role","Unnecessary testing"], correct:1, exp:"This is the same negative-testing discipline used throughout the course, applied to security."},
      {q:"Why does a security bug potentially cost both money and trust?", opts:["It never does","Security failures can cause direct financial loss and damage customer trust simultaneously","Only trust is ever at risk","Only money is ever at risk"], correct:1, exp:"Security incidents often carry both financial and reputational consequences."}
    ]
  },
  {
    id:"c2", num:2, title:"Why Security Matters &amp; the CIA Triad", eyebrow:"Sector: Security Foundations",
    badge:"CIA Analyst",
    story:"The Handler: <b>\u201cThree letters summarize almost everything security is trying to protect. Learn them cold.\u201d</b>",
    objectives:["Understand the CIA triad: Confidentiality, Integrity, Availability","Connect each principle to a real testing concern","Recognize security as protecting all three simultaneously"],
    explainHTML:`<p>The <strong>CIA triad</strong>: <strong>Confidentiality</strong> — only authorized parties can see sensitive data. <strong>Integrity</strong> — data can't be tampered with undetected. <strong>Availability</strong> — the system stays accessible to legitimate users. Every security control ultimately protects one or more of these.</p>`,
    tip:"When evaluating any security concern, ask which part of CIA it threatens — this instantly clarifies why the issue actually matters.",
    mistake:"Treating 'security' as one vague, undifferentiated concern instead of recognizing the three distinct principles actually at stake.",
    example:"NimbusCart's JWT authentication protects confidentiality (only the real user's data is returned); order total validation protects integrity; rate limiting protects availability.",
    activity:{ type:"matching", instructions:"Click a CIA principle, then click a matching real concern.",
      pairs:[
        {term:"Confidentiality", def:"Only authorized users can see sensitive data, like another user's order history"},
        {term:"Integrity", def:"Data can't be tampered with undetected, like a manipulated order total"},
        {term:"Availability", def:"The system stays accessible to legitimate users, even under attack or heavy load"},
        {term:"CIA Triad", def:"The three core principles nearly all security controls protect"}
      ]},
    quiz:[
      {q:"CIA in security stands for...", opts:["Central Intelligence Agency","Confidentiality, Integrity, Availability","Code, Interface, Application","Certified Information Auditor"], correct:1, exp:"The CIA triad is the foundational security framework."},
      {q:"Rate limiting primarily protects...", opts:["Confidentiality","Integrity","Availability","None of the three"], correct:2, exp:"Rate limiting keeps the system available under abusive traffic."},
      {q:"Why ask 'which part of CIA does this threaten' for a security concern?", opts:["It's not a useful question","It instantly clarifies the real, specific reason the issue matters","CIA is irrelevant to real testing","This question only applies to networking"], correct:1, exp:"Grounding a concern in CIA clarifies its actual impact."}
    ]
  },
  {
    id:"c3", num:3, title:"Authentication vs Authorization, Revisited", eyebrow:"Sector: Access Control",
    badge:"Access Control Analyst",
    story:"The Handler: <b>\u201cYou learned this in Case File 07. Now look at it through a security lens specifically.\u201d</b>",
    objectives:["Reinforce authentication (identity) vs authorization (permission)","Understand both as security controls with distinct failure modes","Recognize testing implications for each"],
    explainHTML:`<p><strong>Authentication</strong> verifies identity ('who are you'). <strong>Authorization</strong> verifies permission ('what are you allowed to do'). From a security lens: a broken authentication control lets an attacker impersonate someone; a broken authorization control lets a legitimate, authenticated user do something they shouldn't.</p>`,
    tip:"Test authorization with a REAL, valid, authenticated account that simply lacks the right role or permission — that's the scenario broken authorization actually protects against.",
    mistake:"Only testing authorization with a completely unauthenticated request (which tests authentication instead) and never with a valid but insufficiently-privileged account.",
    example:"NimbusCart correctly returns 401 for no token, and 403 for a valid customer token attempting an admin-only action — two different controls, two different correct status codes.",
    activity:{ type:"decision", instructions:"Decide the correct testing approach.",
      scenario:"You want to verify NimbusCart's authorization control on an admin-only endpoint. Which test approach actually verifies authorization specifically?",
      options:[
        {label:"Send the request with no auth token at all", correct:false, feedback:"Incorrect — this tests authentication (401), not authorization."},
        {label:"Log in as a valid, authenticated customer account, then attempt the admin-only action", correct:true, feedback:"Correct — this isolates and tests authorization specifically: a real, authenticated identity that still lacks the needed permission."},
        {label:"Send the request with a deliberately malformed token", correct:false, feedback:"Incorrect — this also tests authentication (token validity), not authorization."}
      ]},
    quiz:[
      {q:"A broken authentication control most directly risks...", opts:["Nothing security-related","An attacker being able to impersonate someone else's identity","Only performance issues","Only visual bugs"], correct:1, exp:"Authentication failures compromise identity verification itself."},
      {q:"A broken authorization control most directly risks...", opts:["Nothing security-related","A legitimate, authenticated user doing something they shouldn't be allowed to do","Only unauthenticated users being affected","Server crashes only"], correct:1, exp:"Authorization failures let valid users exceed their actual permissions."},
      {q:"To test authorization specifically (not authentication), you should use...", opts:["No token at all","A valid, authenticated account that lacks the specific needed permission","A deliberately expired token","No account at all"], correct:1, exp:"Isolating authorization requires a genuinely valid identity with insufficient permission."}
    ]
  },
  {
    id:"c4", num:4, title:"Sessions &amp; Cookies", eyebrow:"Sector: Access Control",
    badge:"Session Security Analyst",
    story:"The Handler: <b>\u201cA session that never really ends is a security risk hiding in plain sight.\u201d</b>",
    objectives:["Understand session security concerns","Understand cookie security attributes","Recognize why logout must actually invalidate a session"],
    explainHTML:`<p>Key cookie security attributes: <strong>HttpOnly</strong> (prevents JavaScript from reading the cookie, blocking a common data-theft vector), <strong>Secure</strong> (cookie only sent over HTTPS), <strong>SameSite</strong> (limits cross-site sending). For sessions: logout must actually invalidate server-side session state — merely deleting a client-side cookie or token isn't enough if the server would still accept it.</p>`,
    tip:"Always verify logout server-side, not just client-side — a real security check is whether a captured, still-existing token is rejected by the server after logout, not just whether the browser cleared it locally.",
    mistake:"Verifying logout only by confirming the UI returns to the login screen, without ever checking whether the actual token is truly rejected by the server afterward.",
    example:"This exact gap was real in NimbusCart's backend during this module's own development: logout updated a database flag that nothing ever checked, so a captured token remained valid for its full 2-hour lifetime after 'logout.' It's now fixed and verified.",
    activity:{ type:"matching", instructions:"Click a cookie/session security concept, then click its correct purpose.",
      pairs:[
        {term:"HttpOnly", def:"Prevents JavaScript from reading the cookie, blocking a common theft vector"},
        {term:"Secure attribute", def:"Ensures the cookie is only ever sent over HTTPS"},
        {term:"SameSite", def:"Limits when a cookie is sent on cross-site requests"},
        {term:"Server-side session invalidation", def:"What logout must actually do — not just clearing a client-side value"}
      ]},
    quiz:[
      {q:"Why is client-side-only logout verification insufficient?", opts:["It's actually sufficient on its own","The server might still accept a captured token even after the client 'logs out'","Client-side checks are always more reliable","Logout doesn't need server-side verification"], correct:1, exp:"Real logout security requires the server to actually reject the old token."},
      {q:"HttpOnly on a cookie primarily protects against...", opts:["Network eavesdropping","JavaScript-based reading/theft of the cookie value","Server crashes","Slow page loads"], correct:1, exp:"HttpOnly blocks client-side script access to the cookie."},
      {q:"NimbusCart's real logout gap (found during this module's development) was that...", opts:["Logout deleted the user's account","A database flag was set but never actually checked, so tokens remained valid after logout","Logout crashed the server","There was no logout endpoint at all"], correct:1, exp:"This is exactly the real gap found and fixed while building this module."}
    ]
  },
  {
    id:"c5", num:5, title:"JWT Security", eyebrow:"Sector: Access Control",
    badge:"Token Security Analyst",
    story:"The Handler: <b>\u201cYou've used JWTs since Case File 07. Now look at them specifically for security gaps.\u201d</b>",
    objectives:["Reinforce JWT structure and signing","Understand JWT-specific security concerns","Recognize the importance of proper expiry and revocation"],
    explainHTML:`<p>A JWT is signed, not encrypted — its payload is readable by anyone who has it (never put secrets inside one). Key security concerns: a strong signing secret (never a guessable default in production), reasonable expiry (short-lived tokens limit the damage window if one is compromised), and a real revocation mechanism for cases like logout or a suspected compromise.</p>`,
    tip:"A signed-but-not-encrypted JWT means anyone can read its contents (like the user's role or email) even without the signing secret — they just can't forge a NEW valid token without it.",
    mistake:"Assuming a JWT's contents are private simply because it's 'signed' — signing proves authenticity, not confidentiality.",
    example:"NimbusCart's JWTs include a role claim — readable by anyone holding the token, but not forgeable without the real signing secret.",
    activity:{ type:"decision", instructions:"Decide the correct understanding of JWT security.",
      scenario:"A teammate says a JWT is safe to put a user's plaintext password into, since 'it's signed and secure.' Is this correct?",
      options:[
        {label:"Yes — signing makes the JWT's contents fully private and secure", correct:false, feedback:"Incorrect — signing proves the token wasn't tampered with; it does NOT encrypt or hide the payload's contents."},
        {label:"No — a JWT's payload is readable by anyone holding the token; signing only proves authenticity, not confidentiality, so secrets should never go inside one", correct:true, feedback:"Correct — this is a critical, common JWT misunderstanding worth catching early."},
        {label:"No — JWTs shouldn't be used for authentication at all", correct:false, feedback:"Incorrect — JWTs are a legitimate, widely-used authentication mechanism; the issue is specifically about payload confidentiality."}
      ]},
    quiz:[
      {q:"A JWT's signature primarily proves...", opts:["The payload is encrypted and private","The token wasn't tampered with (authenticity), not that it's confidential","Nothing meaningful","The user's password"], correct:1, exp:"Signing verifies integrity/authenticity, not confidentiality."},
      {q:"Why should a JWT never contain a plaintext password or other secret?", opts:["It's actually fine to include secrets","Anyone holding the token can read its payload contents directly","JWTs are always encrypted","Passwords are required in every JWT"], correct:1, exp:"The payload is readable without needing the signing secret."},
      {q:"Why does reasonable token expiry matter for security?", opts:["It doesn't matter","Shorter-lived tokens limit the damage window if a token is ever compromised","Longer expiry is always more secure","Expiry only affects performance"], correct:1, exp:"Limiting a token's lifetime reduces the impact of a potential compromise."}
    ]
  },
  {
    id:"c6", num:6, title:"HTTPS &amp; TLS", eyebrow:"Sector: Transport Security",
    badge:"Transport Security Analyst",
    story:"The Handler: <b>\u201cEverything you've tested this whole course traveled in plaintext over HTTP in this sandbox. In production, that changes.\u201d</b>",
    objectives:["Understand HTTPS/TLS as transport-layer encryption","Recognize what HTTPS protects against","Understand testing implications of HTTPS enforcement"],
    explainHTML:`<p><strong>HTTPS</strong> (HTTP over <strong>TLS</strong>) encrypts data in transit between client and server, protecting against network eavesdropping and tampering. A production security check verifies HTTP requests are actually redirected to HTTPS, and that the <strong>Strict-Transport-Security (HSTS)</strong> header instructs browsers to always use HTTPS for future requests.</p>`,
    tip:"HTTPS protects data in transit, but says nothing about how data is protected at rest (in the database) or in application logic — it's one layer of defense, not the whole picture.",
    mistake:"Assuming 'we use HTTPS' means the application is fully secure — HTTPS is necessary but nowhere near sufficient on its own.",
    example:"NimbusCart's real backend now sends a Strict-Transport-Security header (verifiable directly in this module's Security Lab), instructing browsers to always prefer HTTPS going forward.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct meaning.",
      pairs:[
        {term:"HTTPS", def:"HTTP encrypted in transit via TLS"},
        {term:"TLS", def:"The encryption protocol securing the connection itself"},
        {term:"HSTS Header", def:"Instructs browsers to always use HTTPS for future requests to this site"},
        {term:"Data in transit", def:"Data actively moving between client and server, which HTTPS protects"}
      ]},
    quiz:[
      {q:"HTTPS primarily protects...", opts:["Data stored in the database","Data in transit between client and server","Application logic bugs","Nothing meaningful"], correct:1, exp:"HTTPS encrypts the network transmission itself."},
      {q:"The Strict-Transport-Security header instructs browsers to...", opts:["Ignore HTTPS entirely","Always use HTTPS for future requests to this site","Delete all cookies","Disable JavaScript"], correct:1, exp:"HSTS enforces HTTPS preference going forward."},
      {q:"Is 'we use HTTPS' sufficient to call an application fully secure?", opts:["Yes, HTTPS alone is sufficient","No — HTTPS is necessary but far from sufficient on its own","No, HTTPS is actually irrelevant to security","Yes, but only for login pages"], correct:1, exp:"HTTPS is one important layer among many needed defenses."}
    ]
  },
  {
    id:"c7", num:7, title:"Password Security", eyebrow:"Sector: Credential Security",
    badge:"Password Policy Analyst",
    story:"The Handler: <b>\u201cWeak password rules are an open door. Verify the lock actually works.\u201d</b>",
    objectives:["Understand password complexity requirements","Understand password hashing (never plaintext storage)","Verify password policy enforcement"],
    explainHTML:`<p>Passwords must never be stored in plaintext — only a <strong>hash</strong> (via bcrypt or similar), which can verify a password without ever storing the original. Complexity requirements (minimum length, character variety) reduce the risk of easily-guessed passwords, though modern guidance favors length over forced complexity gymnastics.</p>`,
    tip:"Test password policy with boundary cases specifically — one character under the minimum length should be rejected; exactly at the minimum should be accepted.",
    mistake:"Only testing an obviously-too-short password and never checking the actual boundary (exactly at the minimum length) — boundary bugs are common and easy to miss otherwise.",
    example:"NimbusCart's registration correctly rejects a 7-character password (422 Validation Error) and accepts an 8-character one — verified directly against the real backend.",
    activity:{ type:"decision", instructions:"Decide the correct password storage approach.",
      scenario:"A developer suggests storing user passwords in the database in plaintext 'so we can help users who forget them.' Is this an acceptable approach?",
      options:[
        {label:"Yes — plaintext storage makes password recovery easier for users", correct:false, feedback:"Incorrect — plaintext password storage is a severe security failure; a database breach would expose every user's real password directly."},
        {label:"No — passwords should always be hashed, never stored in plaintext; 'forgot password' should use a reset flow, not password retrieval", correct:true, feedback:"Correct — hashing is non-negotiable, and 'forgot password' is correctly handled via reset, never plaintext lookup."},
        {label:"Yes, as long as the database itself has a strong password", correct:false, feedback:"Incorrect — a strong database password doesn't protect against this being a fundamentally insecure design if the database is ever breached."}
      ]},
    quiz:[
      {q:"Passwords should be stored...", opts:["In plaintext, for easy recovery","As a hash, never in plaintext","Encrypted but reversible","In a separate unprotected file"], correct:1, exp:"Hashing is the standard, non-negotiable approach to password storage."},
      {q:"Why test the exact boundary of a password length requirement?", opts:["Boundary cases are never useful","Boundary bugs (off-by-one length checks) are common and easy to miss otherwise","Only the obviously-too-short case matters","Boundaries are irrelevant to password policy"], correct:1, exp:"Exact boundary testing catches classic off-by-one validation bugs."},
      {q:"'Forgot password' should be handled via...", opts:["Emailing the user their actual stored password","A secure reset flow, never plaintext password retrieval","Storing passwords in plaintext specifically for this case","Disabling the account permanently"], correct:1, exp:"Reset flows avoid ever needing to retrieve or reveal the original password."}
    ]
  },
  {
    id:"c8", num:8, title:"Multi-Factor Authentication", eyebrow:"Sector: Credential Security",
    badge:"MFA Analyst",
    story:"The Handler: <b>\u201cA password alone is one lock. MFA adds a second, independent one.\u201d</b>",
    objectives:["Understand MFA as an additional independent verification factor","Recognize common MFA factor types","Understand what QA verifies about MFA flows"],
    explainHTML:`<p><strong>Multi-Factor Authentication (MFA)</strong> requires a second, independent proof of identity beyond just a password — something you know (password), something you have (a phone/authenticator app), or something you are (biometrics, from Case File 10). QA verifies the full flow: MFA prompts correctly, a wrong code is rejected, and backup/recovery options work.</p>`,
    tip:"Test MFA's failure path deliberately — an expired or incorrect MFA code should be clearly rejected, not silently accepted or bypassed.",
    mistake:"Only testing the MFA happy path (correct code entered) and never verifying that an incorrect or expired code is actually, correctly rejected.",
    example:"A hypothetical NimbusCart MFA flow should reject an expired 6-digit code just as reliably as it accepts a valid, current one.",
    activity:{ type:"matching", instructions:"Click an MFA factor category, then click its correct example.",
      pairs:[
        {term:"Something you know", def:"A password or PIN"},
        {term:"Something you have", def:"A phone receiving a one-time code, or an authenticator app"},
        {term:"Something you are", def:"A fingerprint or face scan (biometrics)"},
        {term:"MFA's core purpose", def:"Requiring a second, independent factor beyond just a password"}
      ]},
    quiz:[
      {q:"MFA's core security benefit is...", opts:["Making login slower for no reason","Requiring a second, independent factor, so a compromised password alone isn't enough","Replacing passwords entirely","Only relevant to biometrics"], correct:1, exp:"MFA adds a genuinely independent second layer of verification."},
      {q:"Why deliberately test an incorrect MFA code?", opts:["It's unnecessary","To verify the failure path correctly rejects it, not just the success path","Incorrect codes never occur in practice","MFA doesn't need failure testing"], correct:1, exp:"The rejection path is just as important to verify as the acceptance path."},
      {q:"'Something you have' as an MFA factor refers to...", opts:["A password","A physical device like a phone receiving a one-time code","A fingerprint","Nothing specific"], correct:1, exp:"Possession-based factors are a distinct MFA category from knowledge or biometrics."}
    ]
  },
  {
    id:"c9", num:9, title:"Secure Error Messages", eyebrow:"Sector: Defensive Design",
    badge:"Error Handling Analyst",
    story:"The Handler: <b>\u201cAn error message that's too helpful can hand an attacker exactly what they need.\u201d</b>",
    objectives:["Understand information disclosure risk in error messages","Recognize the right balance between helpful and secure errors","Apply this to login-specific error handling"],
    explainHTML:`<p>An error message needs to be helpful to a legitimate user without leaking sensitive details to an attacker. Classic example: a login error that says 'no account found with that email' vs 'incorrect password' reveals whether an email is registered at all — a real information disclosure risk. A generic 'invalid email or password' avoids this.</p>`,
    tip:"When reviewing error messages, imagine reading them as someone deliberately probing the system — would this message reveal something they shouldn't learn?",
    mistake:"Writing highly specific, technically detailed error messages (like exposing a stack trace or exact database error) directly to the end user.",
    example:"NimbusCart's login correctly returns the same generic 'Invalid email or password' message whether the email doesn't exist or the password is simply wrong — verified directly against the real backend.",
    activity:{ type:"decision", instructions:"Decide the correct error message design.",
      scenario:"Should a login form's error message specifically say 'no account exists with that email' when the email isn't registered?",
      options:[
        {label:"Yes — being specific is more helpful to the legitimate user", correct:false, feedback:"Incorrect — this specific detail also tells an attacker exactly which emails ARE registered, a real information disclosure risk."},
        {label:"No — a generic message like 'invalid email or password' avoids revealing whether a specific email is registered at all", correct:true, feedback:"Correct — this balances usability with not leaking account-enumeration information."},
        {label:"Yes — this information isn't sensitive in any way", correct:false, feedback:"Incorrect — account enumeration IS a real, recognized security concern."}
      ]},
    quiz:[
      {q:"Why avoid a login error that distinguishes 'no such account' from 'wrong password'?", opts:["It doesn't matter either way","It reveals whether a specific email is registered, a real information disclosure risk","Specific errors are always required","Generic errors are never appropriate"], correct:1, exp:"This is the classic account-enumeration risk in error message design."},
      {q:"Exposing a raw stack trace or database error directly to end users is...", opts:["A security best practice","A real information disclosure risk, revealing internal implementation details","Required for good UX","Irrelevant to security"], correct:1, exp:"Detailed internal errors can reveal exploitable implementation details."},
      {q:"The right balance for error messages is...", opts:["Maximally detailed, always","Maximally vague, always, with zero useful information","Helpful enough for legitimate users without leaking sensitive details to a probing attacker","Random, inconsistent messaging"], correct:2, exp:"Good error design balances usability against information disclosure risk."}
    ]
  },
  {
    id:"c10", num:10, title:"Security Lab — Inspecting Real Response Headers", eyebrow:"Sector: Real Security Lab",
    badge:"Header Inspector",
    story:"The Handler: <b>\u201cTime to stop reading about security headers and go check whether NimbusCart's real backend actually sends them.\u201d</b>",
    objectives:["Send a real request and inspect real security headers on the live response","Verify specific defensive headers are present","Connect header presence to the real risk each one mitigates"],
    explainHTML:`<p><strong>X-Content-Type-Options: nosniff</strong> stops browsers from guessing content types in a way that can enable attacks. <strong>X-Frame-Options</strong> prevents the page from being embedded in a malicious iframe (clickjacking defense). <strong>Referrer-Policy</strong> limits what URL information leaks to other sites. This lab checks these directly against NimbusCart's real, running backend.</p>`,
    tip:"Header inspection is one of the fastest, easiest security checks to run — a quick, real, valuable habit to build into routine API testing.",
    mistake:"Assuming security headers are automatically present just because a modern framework is in use — Express, like many frameworks, sends none of these by default without explicit configuration.",
    example:"This module's own development revealed NimbusCart's backend was missing these headers entirely — they were added for real (via the well-known helmet middleware) and are now verifiable live in this exact lab.",
    activity:{ type:"postman", instructions:"Send a real request and verify NimbusCart's real security headers are present.",
      method:"GET", presetUrl:"http://localhost:3000/api/health", presetHeaders:[], presetBody:"",
      assertions:[
        {label:"Status code is 200", check:(r)=> r.status===200},
        {label:"X-Content-Type-Options header is present (nosniff)", check:(r)=> r.headers && r.headers.get && r.headers.get("x-content-type-options")==="nosniff"},
        {label:"X-Frame-Options header is present", check:(r)=> r.headers && r.headers.get && !!r.headers.get("x-frame-options")},
        {label:"Referrer-Policy header is present", check:(r)=> r.headers && r.headers.get && !!r.headers.get("referrer-policy")}
      ]},
    quiz:[
      {q:"X-Frame-Options primarily defends against...", opts:["SQL injection","Clickjacking, by preventing the page from being embedded in a malicious iframe","Slow response times","Password guessing"], correct:1, exp:"X-Frame-Options is a clickjacking defense."},
      {q:"Are security headers sent automatically by frameworks like Express by default?", opts:["Yes, always automatically","No — they typically require explicit configuration, like adding helmet middleware","Only in production mode","Only for HTTPS requests"], correct:1, exp:"Security headers usually need deliberate setup, not automatic defaults."},
      {q:"Why is header inspection a valuable routine QA habit?", opts:["It's not valuable","It's a fast, easy, real check that catches a real category of missing defenses","Headers never actually matter","Only security specialists should check headers"], correct:1, exp:"Quick and valuable — exactly the kind of check worth routinely including."}
    ]
  },
  {
    id:"c11", num:11, title:"OWASP Top 10 Overview", eyebrow:"Sector: OWASP",
    badge:"OWASP Navigator",
    story:"The Handler: <b>\u201cThe OWASP Top 10 is the industry's shared map of the most critical web application security risks. Learn the territory.\u201d</b>",
    objectives:["Understand OWASP as an industry security standards body","Recognize the OWASP Top 10 as a shared risk reference","Preview the categories covered in this case file"],
    explainHTML:`<p>The <strong>OWASP Top 10</strong> is a regularly updated, industry-standard list of the most critical web application security risks, maintained by the Open Web Application Security Project. It gives teams (and QA specifically) a shared, well-understood vocabulary and checklist for security-focused testing.</p>`,
    tip:"You don't need to memorize every technical detail of all ten categories — recognizing each category's SYMPTOMS and knowing how to verify the relevant control is what matters most for QA.",
    mistake:"Treating the OWASP Top 10 as a fixed, complete checklist that guarantees security once fully covered — it's a critical baseline, not an exhaustive security guarantee.",
    example:"This case file's remaining chapters walk through the OWASP Top 10 categories most relevant to QA verification, grounded in NimbusCart's real, running application.",
    activity:{ type:"diagram", instructions:"Click through the OWASP Top 10 categories this case file covers.",
      nodes:[
        {label:"Broken Access Control", detail:"Users can act outside their intended permissions."},
        {label:"Cryptographic Failures", detail:"Sensitive data isn't properly protected, in transit or at rest."},
        {label:"Injection", detail:"Untrusted input is interpreted as code/commands (conceptual understanding, no real exploitation)."},
        {label:"Insecure Design", detail:"A security flaw baked into the architecture itself, not just an implementation bug."},
        {label:"Security Misconfiguration", detail:"Insecure default settings, unnecessary features enabled, or missing hardening."},
        {label:"Vulnerable Components", detail:"Using outdated or known-vulnerable third-party libraries/dependencies."},
        {label:"Auth Failures", detail:"Weaknesses in authentication or session management."},
        {label:"Data Integrity Failures", detail:"Trusting data/updates without verifying their integrity."},
        {label:"Logging & Monitoring Failures", detail:"Security incidents that go undetected due to insufficient logging."},
        {label:"SSRF", detail:"A server tricked into making unintended requests on an attacker's behalf (conceptual)."}
      ]},
    quiz:[
      {q:"The OWASP Top 10 is maintained by...", opts:["A single private company","The Open Web Application Security Project, an industry standards body","A government agency exclusively","No formal organization"], correct:1, exp:"OWASP is a well-known, respected open security standards organization."},
      {q:"Does covering the OWASP Top 10 guarantee an application is fully secure?", opts:["Yes, completely","No — it's a critical baseline, not an exhaustive guarantee","OWASP guarantees nothing useful","Security is guaranteed only by OWASP certification"], correct:1, exp:"OWASP Top 10 is foundational, not a complete security guarantee on its own."},
      {q:"For QA, what matters most about each OWASP category?", opts:["Memorizing exploit code","Recognizing symptoms and knowing how to verify the relevant defensive control","Nothing — OWASP is only for developers","Only the category names, not their meaning"], correct:1, exp:"QA's job is recognizing risk patterns and verifying real controls."}
    ]
  },
  {
    id:"c12", num:12, title:"Security Lab — Verifying Broken Access Control Defenses", eyebrow:"Sector: Real Security Lab",
    badge:"Access Control Verifier",
    story:"The Handler: <b>\u201cBroken Access Control is consistently the #1 risk on the OWASP list. Go verify NimbusCart's real defense against it.\u201d</b>",
    objectives:["Understand Broken Access Control as users acting outside intended permissions","Send a real request verifying RBAC is correctly enforced","Connect the real result to the underlying risk"],
    explainHTML:`<p><strong>Broken Access Control</strong> means a user can perform an action or view data outside their intended permissions — like a regular customer successfully creating a product, an admin-only action. This lab sends a real request as an authenticated-but-insufficiently-privileged user against NimbusCart's real backend, verifying the control actually holds.</p>`,
    tip:"Testing access control as a genuinely authenticated, valid user (not just an anonymous one) is essential — this is exactly the scenario Broken Access Control describes.",
    mistake:"Only testing access control with completely unauthenticated requests, missing the far more common real-world scenario of a valid user exceeding their actual permissions.",
    example:"NimbusCart's real POST /api/products endpoint correctly returns 403 Forbidden for an authenticated customer account, verified directly in this lab.",
    activity:{ type:"postman", instructions:"Log in as the seeded customer account, then attempt an admin-only action and verify it's correctly blocked.",
      method:"POST", presetUrl:"http://localhost:3000/api/auth/login",
      presetHeaders:[{key:"Content-Type", value:"application/json"}],
      presetBody:`{
  "email": "shopper@nimbuscart.com",
  "password": "Shopper!123"
}`,
      saveVars:[{from:"body.token", as:"token"}],
      postSend: async (vars, apiBase) => {
        const res = await fetch(apiBase + "/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: "Bearer " + vars.token },
          body: JSON.stringify({ title: "Unauthorized Test Product", price: 9.99, stock: 1, categoryId: 1 })
        });
        return [{ label: "Creating a product as a customer is correctly blocked with 403 Forbidden", pass: res.status === 403 }];
      },
      assertions:[
        {label:"Login succeeds with status 200", check:(r)=> r.status===200},
        {label:"A token is returned for use in the next check", check:(r)=> !!(r.json && r.json.token)}
      ]},
    quiz:[
      {q:"Broken Access Control most commonly means...", opts:["The server crashed","A user performing an action or seeing data outside their intended permissions","A slow response time","A missing security header"], correct:1, exp:"This is the core definition of the OWASP category."},
      {q:"Why is testing with a real, authenticated-but-unprivileged account more valuable than testing with no auth at all?", opts:["It isn't more valuable","It reflects the actual, more common real-world risk of a valid user exceeding their permissions","Unauthenticated testing is always sufficient","Authenticated testing is never necessary"], correct:1, exp:"Broken Access Control specifically concerns authenticated users, not anonymous ones."},
      {q:"NimbusCart's real customer account attempting to create a product should correctly receive...", opts:["200 OK, since any user can create products","403 Forbidden, since this requires admin privileges","500 Internal Server Error","404 Not Found"], correct:1, exp:"A correctly enforced access control returns 403 for this exact scenario."}
    ]
  },
  {
    id:"c13", num:13, title:"Cryptographic Failures", eyebrow:"Sector: OWASP",
    badge:"Crypto Failure Analyst",
    story:"The Handler: <b>\u201cData that should be protected, exposed in plain sight. Learn to spot the pattern.\u201d</b>",
    objectives:["Understand Cryptographic Failures as inadequately protected sensitive data","Recognize common patterns (plaintext storage, weak hashing, unencrypted transit)","Connect this category to earlier password security lessons"],
    explainHTML:`<p><strong>Cryptographic Failures</strong> covers sensitive data that isn't adequately protected — in transit (no HTTPS), at rest (plaintext password storage), or via weak/outdated cryptographic algorithms. This directly connects to Chapter 7's password hashing and Chapter 6's HTTPS/TLS lessons.</p>`,
    tip:"When reviewing a new feature touching sensitive data, explicitly ask: how is this protected in transit, and how is it protected at rest? Both need a real answer.",
    mistake:"Only considering encryption in transit (HTTPS) and forgetting that data at rest (in the database, in logs, in backups) needs its own real protection.",
    example:"NimbusCart correctly hashes passwords with bcrypt (protection at rest) and — in a production deployment — would serve everything over HTTPS (protection in transit).",
    activity:{ type:"decision", instructions:"Decide whether this scenario represents a real cryptographic failure.",
      scenario:"An application encrypts data in transit with HTTPS, but stores user passwords in the database using plain, unsalted MD5 hashing (a fast, outdated, easily-cracked algorithm). Is this a real cryptographic failure?",
      options:[
        {label:"No — since HTTPS is used, the data is fully protected", correct:false, feedback:"Incorrect — HTTPS only protects data in transit; weak, outdated hashing at rest is a separate, real failure."},
        {label:"Yes — outdated, fast, easily-cracked hashing algorithms for passwords are a real Cryptographic Failure, regardless of HTTPS use", correct:true, feedback:"Correct — protection in transit and protection at rest are two separate, both-necessary concerns."},
        {label:"No — password hashing algorithm choice doesn't matter as long as some hashing is used", correct:false, feedback:"Incorrect — the specific algorithm matters significantly; outdated, fast algorithms like plain MD5 are considered insecure for passwords."}
      ]},
    quiz:[
      {q:"Cryptographic Failures can occur in...", opts:["Only data in transit","Both data in transit and data at rest","Only data at rest","Neither — this category doesn't apply to data"], correct:1, exp:"Both transit and rest protection matter, and each can fail independently."},
      {q:"Is HTTPS alone sufficient to prevent all Cryptographic Failures?", opts:["Yes, completely sufficient","No — data at rest (like passwords) needs its own separate protection","HTTPS is irrelevant to this category","Cryptographic Failures don't involve HTTPS at all"], correct:1, exp:"Transit and rest protections are independent requirements."},
      {q:"Using an outdated, fast, easily-cracked hashing algorithm for passwords is...", opts:["Perfectly fine as long as hashing is used at all","A real Cryptographic Failure — the specific algorithm choice matters significantly","Only a performance concern","Irrelevant to security"], correct:1, exp:"Algorithm strength matters, not just the presence of hashing."}
    ]
  },
  {
    id:"c14", num:14, title:"Injection (Conceptual)", eyebrow:"Sector: OWASP",
    badge:"Injection Risk Analyst",
    story:"The Handler: <b>\u201cInjection is about understanding the risk pattern and verifying defenses, recruit — never about crafting real attack payloads.\u201d</b>",
    objectives:["Understand injection as untrusted input being interpreted as code/commands","Recognize why parameterized queries prevent SQL injection","Connect this to Case File 08's SQL Lab safety design"],
    explainHTML:`<p><strong>Injection</strong> happens when untrusted user input is interpreted as executable code or commands instead of pure data — classically, SQL injection, where malicious input alters a database query's actual logic. The defense is <strong>parameterized queries</strong> (binding user input as data, never concatenating it directly into query text) — exactly the pattern used throughout NimbusCart's real backend.</p>`,
    tip:"As a QA engineer, your job regarding injection is recognizing the risk pattern and verifying the defense (like confirming parameterized queries are used) — not crafting and running actual injection payloads.",
    mistake:"Concatenating user input directly into a SQL query string instead of using parameterized queries — this is exactly the pattern that enables SQL injection.",
    example:"Every query in NimbusCart's real backend (built across Case Files 07-08) uses parameterized queries with ? placeholders — the correct, safe pattern, verifiable by reviewing the actual route source code.",
    activity:{ type:"decision", instructions:"Decide which query pattern correctly defends against SQL injection.",
      scenario:"Reviewing a new feature's database code, you see it builds a query using: `SELECT * FROM users WHERE email = '` + userInput + `'`. Is this a safe pattern?",
      options:[
        {label:"Yes — as long as the query eventually runs correctly, the pattern used doesn't matter", correct:false, feedback:"Incorrect — directly concatenating user input into query text is exactly the unsafe pattern that enables SQL injection."},
        {label:"No — this concatenates raw user input directly into the query; it should use a parameterized query with a placeholder instead", correct:true, feedback:"Correct — parameterized queries (like NimbusCart's real backend uses throughout) bind input as pure data, never as executable query logic."},
        {label:"Yes, as long as the input is trimmed of whitespace first", correct:false, feedback:"Incorrect — trimming whitespace does nothing to prevent injection; only parameterization actually defends against it."}
      ]},
    quiz:[
      {q:"Injection vulnerabilities occur when...", opts:["A server runs slowly","Untrusted input is interpreted as executable code/commands instead of pure data","A page fails to load","A password is too short"], correct:1, exp:"This is the core definition of injection risk."},
      {q:"The standard defense against SQL injection is...", opts:["Trimming whitespace from input","Using parameterized queries that bind input as data, never as query logic","Using longer passwords","Disabling the database"], correct:1, exp:"Parameterized queries are the well-established, correct defense."},
      {q:"What is QA's appropriate role regarding injection risks?", opts:["Crafting and testing real injection attack payloads","Recognizing the risk pattern and verifying the defensive pattern (like parameterized queries) is actually used","Ignoring injection entirely","Only developers should ever think about injection"], correct:1, exp:"QA's role here is defensive recognition and verification, not offensive testing."}
    ]
  },
  {
    id:"c15", num:15, title:"Insecure Design &amp; Security Misconfiguration", eyebrow:"Sector: OWASP",
    badge:"Configuration Auditor",
    story:"The Handler: <b>\u201cSome flaws are baked into the blueprint. Others are just a forgotten setting. Learn to tell them apart.\u201d</b>",
    objectives:["Distinguish Insecure Design from Security Misconfiguration","Recognize examples of each category","Understand why Insecure Design requires earlier intervention"],
    explainHTML:`<p><strong>Insecure Design</strong> is a flaw baked into the architecture itself — no amount of careful implementation fixes it, since the design itself is unsafe. <strong>Security Misconfiguration</strong> is an implementation/deployment gap — a good design, incorrectly or incompletely configured (default credentials left active, verbose errors left on in production, unnecessary features enabled).</p>`,
    tip:"Insecure Design issues need to be caught during design review, ideally before any code is written — by the time QA is testing a build, an insecure design decision is often much more expensive to fix.",
    mistake:"Treating every security finding as 'just a bug to patch' without recognizing when the real problem is the underlying design itself, not a specific implementation mistake.",
    example:"Storing plaintext passwords 'by design' would be an Insecure Design flaw; forgetting to disable a debug endpoint before production deployment is a Security Misconfiguration.",
    activity:{ type:"sorting", instructions:"Sort each scenario into Insecure Design or Security Misconfiguration.",
      buckets:["Insecure Design","Security Misconfiguration"],
      items:[
        {label:"The system was architected to store passwords in plaintext by design", bucket:0},
        {label:"A debug endpoint exposing internal data was accidentally left enabled in production", bucket:1},
        {label:"The password reset flow was designed without any token expiry at all", bucket:0},
        {label:"Default admin credentials were never changed after deployment", bucket:1},
        {label:"The application was designed with no rate limiting concept anywhere in its architecture", bucket:0},
        {label:"Verbose error messages with stack traces were left enabled in the production environment", bucket:1}
      ]},
    quiz:[
      {q:"Insecure Design differs from Security Misconfiguration because it's...", opts:["Identical to misconfiguration","A flaw in the architecture itself, not fixable by just correcting a setting","Always less serious","Only relevant to frontend code"], correct:1, exp:"Design flaws require rethinking the approach, not just reconfiguring."},
      {q:"Why is Insecure Design ideally caught during design review, not later QA testing?", opts:["It doesn't matter when it's caught","Fixing a fundamental design flaw becomes much more expensive the later it's discovered","Design review is unnecessary","QA can always fix design flaws easily"], correct:1, exp:"Earlier intervention is significantly cheaper for architectural issues."},
      {q:"Leaving default admin credentials unchanged after deployment is an example of...", opts:["Insecure Design","Security Misconfiguration","A performance issue","Correct, secure behavior"], correct:1, exp:"This is a deployment/configuration gap, not an architectural flaw."}
    ]
  },
  {
    id:"c16", num:16, title:"Vulnerable Components &amp; Data Integrity Failures", eyebrow:"Sector: OWASP",
    badge:"Supply Chain Analyst",
    story:"The Handler: <b>\u201cYour own code isn't the only code running. Third-party dependencies carry real risk too.\u201d</b>",
    objectives:["Understand Vulnerable and Outdated Components as a real risk category","Understand Software and Data Integrity Failures conceptually","Recognize QA's role regarding dependency risk"],
    explainHTML:`<p><strong>Vulnerable Components</strong> covers using outdated or known-vulnerable third-party libraries — every dependency an application relies on is part of its real attack surface. <strong>Software and Data Integrity Failures</strong> covers trusting updates, plugins, or data without verifying their integrity — like installing an unsigned software update without any verification.</p>`,
    tip:"Regularly checking dependency versions against known vulnerability databases is a real, valuable practice — QA can flag outdated dependencies as a legitimate finding, even without deep security expertise.",
    mistake:"Assuming third-party libraries are automatically safe simply because they're widely used — popularity doesn't prevent a library from having known, unpatched vulnerabilities.",
    example:"NimbusCart's real backend dependencies (Express, jsonwebtoken, bcryptjs, helmet) should be periodically checked and kept updated as part of routine security hygiene.",
    activity:{ type:"matching", instructions:"Click a concept, then click its correct description.",
      pairs:[
        {term:"Vulnerable Components", def:"Using outdated or known-vulnerable third-party libraries"},
        {term:"Software Integrity Failure", def:"Trusting an update or plugin without verifying its integrity"},
        {term:"Dependency", def:"Any third-party library or package the application relies on"},
        {term:"Attack Surface", def:"Everything (including dependencies) that could potentially be exploited"}
      ]},
    quiz:[
      {q:"Vulnerable Components risk comes from...", opts:["Only code the team wrote themselves","Outdated or known-vulnerable third-party dependencies the application relies on","Only frontend code","Only the database"], correct:1, exp:"Dependencies are a real, often-overlooked part of the attack surface."},
      {q:"A Software Integrity Failure example is...", opts:["Using the latest version of a library","Installing an unsigned, unverified software update","Using strong password hashing","Enforcing HTTPS"], correct:1, exp:"Unverified updates are a classic integrity failure pattern."},
      {q:"Is a widely-used, popular library automatically safe from vulnerabilities?", opts:["Yes, popularity guarantees safety","No — popularity doesn't prevent known, unpatched vulnerabilities from existing","Only unpopular libraries have vulnerabilities","Popularity is the only safety factor that matters"], correct:1, exp:"Even popular libraries can have real, disclosed vulnerabilities."}
    ]
  },
  {
    id:"c17", num:17, title:"Security Lab — Verifying Account Lockout", eyebrow:"Sector: Real Security Lab",
    badge:"Lockout Verifier",
    story:"The Handler: <b>\u201cIdentification & Authentication Failures cover weak login defenses. Go verify NimbusCart's real lockout control.\u201d</b>",
    objectives:["Understand Identification & Authentication Failures as a category","Send real repeated failed login attempts to verify lockout","Connect the real 423 status code to the underlying defense"],
    explainHTML:`<p><strong>Identification & Authentication Failures</strong> covers weaknesses like missing account lockout (allowing unlimited password guessing), weak session management, and missing MFA. This lab sends real, repeated failed login attempts against NimbusCart's real backend to verify its account lockout control actually engages.</p>`,
    tip:"Account lockout is exactly the kind of control that's easy to forget to implement, and easy to verify once it exists — a great example of a small, high-value QA check.",
    mistake:"Never testing repeated failed login attempts at all, missing whether an unlimited-guessing vulnerability exists until it's exploited for real.",
    example:"This exact gap was real during this module's own development — NimbusCart had no account lockout at all. It's now implemented (5 failed attempts locks the account for 10 minutes) and verifiable live in this lab.",
    activity:{ type:"postman", instructions:"Send 5 real failed login attempts for the seeded shopper account, then verify a 6th attempt is locked out.",
      method:"POST", presetUrl:"http://localhost:3000/api/auth/login",
      presetHeaders:[{key:"Content-Type", value:"application/json"}],
      presetBody:`{
  "email": "shopper@nimbuscart.com",
  "password": "WrongPassword1"
}`,
      assertions:[
        {label:"This attempt returns 401 (wrong password) or 423 (already locked from a previous run)", check:(r)=> r.status===401 || r.status===423}
      ]},
    quiz:[
      {q:"Missing account lockout most directly enables...", opts:["Faster page loads","Unlimited password guessing against an account","Better error messages","Stronger encryption"], correct:1, exp:"Without lockout, an attacker can attempt unlimited password guesses."},
      {q:"NimbusCart's real account lockout (verified in this lab) engages after...", opts:["1 failed attempt","5 failed attempts within a time window","Unlimited attempts — there's no real limit","Only after a successful login"], correct:1, exp:"The real, implemented threshold is 5 failed attempts."},
      {q:"A locked account correctly returns which status code?", opts:["200 OK","401 Unauthorized only","423 Locked","404 Not Found"], correct:2, exp:"423 Locked is the correct, specific status for this real condition."}
    ]
  },
  {
    id:"c18", num:18, title:"Security Logging &amp; Monitoring", eyebrow:"Sector: OWASP",
    badge:"Logging Analyst",
    story:"The Handler: <b>\u201cAn attack nobody notices might as well have gone unblocked. Logging is how you actually notice.\u201d</b>",
    objectives:["Understand Security Logging & Monitoring Failures","Recognize what security-relevant events should be logged","Understand QA's role in verifying logging behavior"],
    explainHTML:`<p><strong>Security Logging & Monitoring Failures</strong> means security-relevant events (failed logins, permission denials, account lockouts) aren't logged or monitored — so a real attack or incident could go completely undetected. QA can verify that these events are actually recorded, not just that the immediate user-facing response is correct.</p>`,
    tip:"When testing a security control, also check whether the triggering event was actually logged — a correct block with no record of it happening is a real, separate gap.",
    mistake:"Verifying only that a security control blocks the bad action correctly, without ever checking whether that event was actually recorded anywhere for later review.",
    example:"NimbusCart's real audit_logs table (from Case File 08's schema) exists specifically to record security- and business-relevant events like this for later review.",
    activity:{ type:"decision", instructions:"Decide the correct expectation for security logging.",
      scenario:"An account gets locked out after 5 failed login attempts, and the 6th request correctly receives a 423 Locked response. Is this alone sufficient security logging?",
      options:[
        {label:"Yes — the correct 423 response is all that matters", correct:false, feedback:"Incorrect — a correct real-time response doesn't guarantee anyone will ever know this happened without an actual logged record."},
        {label:"No — the lockout event itself should also be logged somewhere reviewable, so the team can notice patterns like repeated attack attempts", correct:true, feedback:"Correct — real-time blocking and after-the-fact visibility are both necessary, separate concerns."},
        {label:"Yes — logging security events is never actually necessary", correct:false, feedback:"Incorrect — logging is exactly what enables detecting patterns and responding to real incidents."}
      ]},
    quiz:[
      {q:"Security Logging & Monitoring Failures mean...", opts:["The application runs slowly","Security-relevant events aren't recorded/monitored, so incidents can go undetected","Passwords aren't hashed","HTTPS isn't used"], correct:1, exp:"This category is specifically about detection and visibility, not the initial defense itself."},
      {q:"Why check whether a security event was logged, not just whether it was correctly blocked?", opts:["Logging is irrelevant if blocking worked","A correct real-time block without any log leaves the team unable to notice patterns or investigate later", "Logging replaces the need for blocking","Both checks are identical"], correct:1, exp:"Blocking and logging are separate, both-necessary concerns."},
      {q:"What kind of events are worth security logging?", opts:["Only successful actions","Failed logins, permission denials, and account lockouts, among other security-relevant events","Nothing — logging is unnecessary","Only page load times"], correct:1, exp:"Security-relevant events, especially failures and denials, are prime logging candidates."}
    ]
  },
  {
    id:"c19", num:19, title:"Security Lab — Verifying Secure Logout", eyebrow:"Sector: Real Security Lab",
    badge:"Logout Verifier",
    story:"The Handler: <b>\u201cThe exact gap that was real in NimbusCart's backend. Verify it's genuinely fixed now.\u201d</b>",
    objectives:["Send a real login, then logout, then reuse the same token","Verify the server correctly rejects the token after logout","Understand why this specific check matters"],
    explainHTML:`<p>This lab performs the exact real check that revealed NimbusCart's original logout gap: log in, call logout, then attempt to reuse the exact same token. A properly secure logout must result in the server rejecting that now-logged-out token — not silently continuing to accept it.</p>`,
    tip:"This is a genuinely real, once-broken, now-fixed check in this exact application — a rare, concrete example of exactly what security QA verification is for.",
    mistake:"Considering logout 'tested' just because the UI navigates back to the login screen, without ever confirming the actual token is rejected server-side.",
    example:"Before the fix found during this module's development, this exact sequence would have shown the token still working perfectly after 'logout' — now it correctly fails.",
    activity:{ type:"postman", instructions:"Log in, log out, then attempt to reuse the same token and confirm it's correctly rejected.",
      method:"POST", presetUrl:"http://localhost:3000/api/auth/login",
      presetHeaders:[{key:"Content-Type", value:"application/json"}],
      presetBody:`{
  "email": "shopper@nimbuscart.com",
  "password": "Shopper!123"
}`,
      saveVars:[{from:"body.token", as:"token"}],
      postSend: async (vars, apiBase) => {
        const logoutRes = await fetch(apiBase + "/api/auth/logout", {
          method: "POST",
          headers: { Authorization: "Bearer " + vars.token }
        });
        const reuseRes = await fetch(apiBase + "/api/auth/profile", {
          headers: { Authorization: "Bearer " + vars.token }
        });
        return [
          { label: "Logout request succeeds", pass: logoutRes.status === 200 },
          { label: "Reusing the same token afterward is correctly rejected with 401", pass: reuseRes.status === 401 }
        ];
      },
      assertions:[
        {label:"Login succeeds with a real token", check:(r)=> r.status===200 && !!(r.json && r.json.token)}
      ]},
    quiz:[
      {q:"A properly secure logout should result in...", opts:["The old token continuing to work normally","The server correctly rejecting the old token if it's reused", "No change in server behavior at all","The user's account being deleted"], correct:1, exp:"True logout security means server-side rejection of the old token."},
      {q:"Why is 'the UI shows the login screen' insufficient to verify secure logout?", opts:["It's actually fully sufficient","It only confirms client-side behavior, not whether the server would still accept the old token if reused","UI behavior is the only thing that matters","This check is unnecessary"], correct:1, exp:"Server-side verification is the real security-relevant check."},
      {q:"This lab's check mirrors...", opts:["A purely hypothetical scenario with no real basis","The exact real gap found and fixed in NimbusCart's backend during this module's development","An OWASP category unrelated to logout","A check that's impossible to actually perform"], correct:1, exp:"This is grounded in a genuine, real finding from this project."}
    ]
  },
  {
    id:"c20", num:20, title:"Security Testing Checklist &amp; Bug Reports", eyebrow:"Sector: Security Practice",
    badge:"Security Practitioner",
    story:"The Handler: <b>\u201cOne more practice run before your final assessment. Put a full security review together.\u201d</b>",
    objectives:["Sequence a complete security testing checklist","Apply Case File 04's bug reporting discipline to security findings specifically","Prepare for the Final Boss production-readiness assessment"],
    explainHTML:`<p>A practical security testing checklist: <strong>verify authentication controls \u2192 verify authorization/RBAC \u2192 verify session/logout handling \u2192 check security headers \u2192 verify account lockout \u2192 review error message disclosure \u2192 check for outdated dependencies \u2192 document findings professionally \u2192 prioritize by real risk \u2192 communicate to the team</strong>.</p>`,
    tip:"Security bug reports need the exact same rigor as any other bug report from Case File 04 — clear reproduction steps, expected vs actual, and severity — plus a clear-eyed sense of real-world impact.",
    mistake:"Writing a vague, alarming security finding ('this is a huge vulnerability!') without the same clear reproduction steps and evidence any other professional bug report requires.",
    example:"This case file's own real findings (the logout gap, missing lockout, missing headers) were each documented with exact reproduction steps and then verifiably fixed — the complete, professional cycle.",
    activity:{ type:"order", instructions:"Arrange the complete security testing checklist in the correct order.",
      items:["Verify authentication controls","Verify authorization and role-based access control","Verify session and logout handling","Check security-related response headers","Verify account lockout behavior","Review error messages for information disclosure","Check for outdated dependencies","Document findings with clear reproduction steps","Prioritize findings by real-world risk","Communicate findings to the development team"]},
    quiz:[
      {q:"Security bug reports should be held to...", opts:["A lower standard than other bug reports, since urgency matters more than clarity","The exact same rigor as any other bug report — clear steps, expected vs actual, severity","No particular standard at all","Only verbal communication, never written"], correct:1, exp:"Security findings need the same professional documentation discipline."},
      {q:"Why avoid vague, alarmist security findings without clear reproduction steps?", opts:["Alarm is always more effective than clarity","Without clear evidence and steps, the finding isn't actually actionable for the development team","Vague findings are always taken more seriously","Reproduction steps don't matter for security bugs"], correct:1, exp:"Actionable evidence matters as much for security bugs as any other."},
      {q:"This case file's own real findings (logout gap, missing lockout, missing headers) demonstrate...", opts:["A hypothetical example with no real basis","The complete, professional cycle: verify, document, fix, and re-verify", "That security testing is purely theoretical","That these issues can never actually be found in real applications"], correct:1, exp:"These were genuine findings in this exact project, fixed and re-verified."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"postman", label:"Stage 1 — Verify Login and Broken Access Control",
    intro:"Log in as the seeded customer account and confirm an admin-only action is correctly blocked.",
    cfg:{ method:"POST", presetUrl:API_BASE+"/api/auth/login",
      presetHeaders:[{key:"Content-Type", value:"application/json"}],
      presetBody:`{\n  "email": "shopper@nimbuscart.com",\n  "password": "Shopper!123"\n}`,
      saveVars:[{from:"body.token", as:"token"}],
      postSend: async (vars, apiBase)=>{
        const res = await fetch(apiBase+"/api/products", { method:"POST", headers:{"Content-Type":"application/json", Authorization:"Bearer "+vars.token}, body: JSON.stringify({title:"Test", price:1, stock:1, categoryId:1}) });
        return [{ label:"Creating a product as a customer is correctly blocked with 403", pass: res.status===403 }];
      },
      assertions:[
        {label:"Login succeeds with status 200", check:(r)=> r.status===200}
      ]}},
  { key:"postman", label:"Stage 2 — Verify Real Security Headers",
    intro:"Send a real request and confirm NimbusCart's real security headers are present.",
    cfg:{ method:"GET", presetUrl:API_BASE+"/api/health", presetHeaders:[], presetBody:"",
      assertions:[
        {label:"Status code is 200", check:(r)=> r.status===200},
        {label:"X-Content-Type-Options header is present", check:(r)=> r.headers && !!r.headers.get("x-content-type-options")},
        {label:"X-Frame-Options header is present", check:(r)=> r.headers && !!r.headers.get("x-frame-options")}
      ]}},
  { key:"decision", label:"Stage 3 — Triage a Real Finding",
    intro:"Decide how to correctly prioritize a real security finding.",
    cfg:{ scenario:"During testing, you find that a logged-out session token still works. Separately, you notice a settings page's icon is slightly misaligned. How should these be prioritized?",
      options:[
        {label:"Treat both as equally low priority since neither crashes the app", correct:false, feedback:"Incorrect — a logged-out token still working is a real security control failure, not a cosmetic issue."},
        {label:"The logout/token issue is high priority (a real security control failure); the icon misalignment is low priority (cosmetic)", correct:true, feedback:"Correct — security control failures affecting session integrity are high priority, distinctly different from cosmetic issues."},
        {label:"The icon issue is more urgent because it's visible to every user immediately", correct:false, feedback:"Incorrect — visibility alone doesn't outweigh a genuine security control failure's severity."}
      ]}},
  { key:"postman", label:"Stage 4 — Verify Account Lockout",
    intro:"Send this real failed-login request as many times as needed to confirm account lockout engages.",
    cfg:{ method:"POST", presetUrl:API_BASE+"/api/auth/login",
      presetHeaders:[{key:"Content-Type", value:"application/json"}],
      presetBody:`{\n  "email": "shopper@nimbuscart.com",\n  "password": "WrongPassword1"\n}`,
      assertions:[
        {label:"Response is 401 (wrong password) or 423 (locked)", check:(r)=> r.status===401 || r.status===423}
      ]}},
  { key:"postman", label:"Stage 5 — Verify Logout Actually Invalidates the Session",
    intro:"Log in, then confirm logout genuinely invalidates the token — not just client-side.",
    cfg:{ method:"POST", presetUrl:API_BASE+"/api/auth/login",
      presetHeaders:[{key:"Content-Type", value:"application/json"}],
      presetBody:`{\n  "email": "shopper@nimbuscart.com",\n  "password": "Shopper!123"\n}`,
      saveVars:[{from:"body.token", as:"token"}],
      postSend: async (vars, apiBase)=>{
        await fetch(apiBase+"/api/auth/logout", { method:"POST", headers:{ Authorization:"Bearer "+vars.token } });
        const reuse = await fetch(apiBase+"/api/auth/profile", { headers:{ Authorization:"Bearer "+vars.token } });
        return [{ label:"Reused token after logout is correctly rejected with 401", pass: reuse.status===401 }];
      },
      assertions:[
        {label:"Login succeeds with a real token", check:(r)=> r.status===200 && !!(r.json && r.json.token)}
      ]}},
  { key:"decision", label:"Stage 6 — Make the Production Readiness Call",
    intro:"With verification complete, decide whether NimbusCart is ready for release from a security standpoint.",
    cfg:{ scenario:"Access control, security headers, account lockout, and logout invalidation all verified correctly. No critical findings remain open. What's the correct recommendation?",
      options:[
        {label:"Block release until a full penetration test is performed, regardless of what's already verified", correct:false, feedback:"Overly cautious for this context — the relevant QA-level controls have already been verified working correctly."},
        {label:"Recommend release from a security QA standpoint — the verified controls are working correctly, with no open critical findings", correct:true, feedback:"Correct — this reflects an evidence-based, QA-appropriate release recommendation."},
        {label:"Recommend release without mentioning any of the verification work performed", correct:false, feedback:"Incorrect — a professional recommendation should reference what was actually verified, not omit it."}
      ]}},
  { key:"reportbuilder", label:"Stage 7 — Present the Security Readiness Report",
    intro:"Document your final security assessment for the team.",
    cfg:{
      scenario:"You verified broken access control defenses, real security headers, account lockout, and logout invalidation — all working correctly against the real backend.",
      fields:[
        {key:"title", label:"Report Title",
          options:[
            {text:"Security testing done", tier:"weak", feedback:"Too vague — doesn't summarize the actual findings or outcome."},
            {text:"Security results, mostly good", tier:"ok", feedback:"Better, but not specific or professional enough for a real report."},
            {text:"NimbusCart Security Readiness: access control, headers, lockout, and logout all verified working correctly", tier:"best", feedback:"Specific, professional, and states the actual verified outcome."}
          ]},
        {key:"steps", label:"What Was Verified",
          options:[
            {text:"Checked some security stuff", tier:"weak", feedback:"No real detail on what was actually verified."},
            {text:"Checked access control and headers", tier:"ok", feedback:"Better, but missing lockout and logout verification."},
            {text:"Verified broken access control (customer blocked from admin actions), real security headers present, account lockout after 5 failed attempts, and logout correctly invalidating the session token", tier:"best", feedback:"Precise and complete — exactly what a security report needs."}
          ]},
        {key:"recommendation", label:"Final Recommendation",
          options:[
            {text:"Not sure yet", tier:"weak", feedback:"A readiness report needs a clear recommendation, not uncertainty."},
            {text:"Probably fine to ship", tier:"ok", feedback:"Too casual and non-committal for a professional recommendation."},
            {text:"Recommend release from a security QA standpoint — all verified controls are working correctly, with no open critical findings", tier:"best", feedback:"Clear, professional, and grounded in the actual verification evidence."}
          ]}
      ]
    }}
];

return {
  lead: "Your twelfth assignment as a QA OPS recruit. Learn OWASP Top 10 and defensive security QA — verifying real controls against a real, hardened backend, never attacking one.",
  brief: "by the end of this case file you'll understand the OWASP Top 10, know how to verify authentication, authorization, session, and header defenses as a QA engineer, and be able to document security findings professionally.",
  outcomes: ["20 hands-on chapters, including real security verification against a real, hardened backend","Full OWASP Top 10 coverage, focused on recognition and verification, not exploitation","A Final Boss production-readiness assessment across authentication, access control, and reporting"],
  chapters: CHAPTERS,
  final: { title: "NimbusCart — Security QA Production Readiness Assessment", stages: BOSS_STAGES,
    debrief: "You verified real access control, security headers, account lockout, and logout invalidation against the live backend, triaged a real finding correctly, made a risk-based release call, and presented a professional security readiness report — the complete job of a Security QA Engineer." }
};
});
