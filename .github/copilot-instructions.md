Strongly prefer minimal, simple implementations.

Use existing project patterns and inspect nearby code before asking for clarification. But when the requirement or intended behavior cannot be inferred safely, do ask me for clarification before continuing.

Do not add redundant guards for invariants guaranteed by the surrounding code. Keep validation and error handling at external boundaries, such as user input, network responses, storage, and browser APIs.

When a clean implementation would benefit from a reusable abstraction, prefer building that abstraction over duplicating logic or writing a one-off workaround. For example, if the code needs to add two Textures texel-wise and no `add(a: Texture, b: Texture)` method exists, prefer creating that helper rather than writing the texel-wise addition directly at the call site. But if creating the abstraction would affect the project's overall structure, ask me before proceeding.