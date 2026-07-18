# Principles

Prefer shorter implementations and ones with less boilerplate.

Do minimal implementation based on requirements: even if you think e.g. a UI feature would make for better UX (or some networking feature would optimize network traffic), don't add it unless I've explicitly requested it.

One level of abstraction per function: high-level orchestration shouldn't contain low-level details. If a block would convolute the function, extract it to a well-named helper method/class/module instead of inlining it. For example, if the code needs to add two arrays element-wise and no `add(arr1, arr2)` method exists, prefer creating that helper rather than writing the element-wise addition directly at the call site. But if extracting the helper would require introducing new modules, directories, or architectural concepts, ask me first.

Use existing project patterns and inspect nearby code before asking for clarification. But when the requirement or intended behavior cannot be inferred safely, do ask me for clarification before continuing.

Do not add redundant guards for invariants guaranteed by the surrounding code. Keep validation and error handling at external boundaries, such as user input, network responses, storage, and browser APIs. If a guard already exists but seems no longer necessary, do not remove it without asking first.

Keep changes narrowly scoped to the requested task. Do not refactor unrelated code unless explicitly requested.

# Project
* Frontend: TypeScript + WebGL2 via Three.js
* Backend: Firestore (with no Firestore Functions) + FireBase Auth
* Run: `npm run dev`
* Structure:
	- src/ - general logic, UI, db
	- /src/UIComponents/ - reusable UI components, one file per component
