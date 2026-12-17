const words = [
 {
  "cat": "Graphics",
  "word": "Specular occlusion",
  "how": "SPEK-yuh-ler uh-KLOO-zhuhn",
  "joke": "The inside of the drawer is reflecting God.",
  "meaning": "Nearby objects block reflections that would otherwise show up in a glossy surface.",
  "tags": "spacial spatial occlusion shiny corner metallic",
  "key": "specular-occlusion",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "Micro-shadowing",
  "how": "MY-kroh SHAD-oh-ing",
  "joke": "Even the pores have a lighting budget.",
  "meaning": "Tiny surface details cast shadows on each other.",
  "tags": "skin pores small detail",
  "key": "micro-shadowing",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "Screen-space reflections",
  "how": "skreen spays ri-FLEK-shuhnz",
  "joke": "I turned around and the building left the puddle.",
  "meaning": "Build reflections from what’s already visible on screen. Offscreen details can disappear.",
  "tags": "ssr mirror floor water",
  "key": "screen-space-reflections",
  "topic": "Reflections",
  "aka": "SSR"
 },
 {
  "cat": "Graphics",
  "word": "Hi-Z SSR",
  "how": "high zee ess ess AR",
  "joke": "Even my reflection is skipping work.",
  "meaning": "A hierarchy of depth buffers lets screen-space reflection rays skip empty regions faster.",
  "tags": "hierarchical z reflections",
  "key": "hi-z-ssr",
  "topic": "Reflections"
 },
 {
  "cat": "Graphics",
  "word": "Reflection probes",
  "how": "ri-FLEK-shuhn prohbz",
  "joke": "The kettle is reflecting a forest. We’re on floor 38.",
  "meaning": "Local snapshots of the surroundings that shiny objects can use for reflections.",
  "tags": "metal cubemap office",
  "key": "reflection-probes",
  "topic": "Reflections"
 },
 {
  "cat": "Graphics",
  "word": "Reflection captures",
  "how": "ri-FLEK-shuhn KAP-cherz",
  "joke": "A group photo for the cutlery.",
  "meaning": "Stored views of the scene used to approximate reflections on nearby objects.",
  "tags": "probes shiny metal",
  "key": "reflection-captures",
  "topic": "Reflections"
 },
 {
  "cat": "Graphics",
  "word": "Parallax-corrected cubemaps",
  "how": "PAIR-uh-laks kuh-REK-tid KYOOB-maps",
  "joke": "The mirror has finally learned where the walls are.",
  "meaning": "Adjust an environment reflection for where the shiny object sits inside a room.",
  "tags": "box projected reflections room",
  "key": "parallax-corrected-cubemaps",
  "topic": "Reflections",
  "aka": "Box-projected cubemaps"
 },
 {
  "cat": "Graphics",
  "word": "Planar reflections",
  "how": "PLAY-ner ri-FLEK-shuhnz",
  "joke": "Render the room twice. The floor asked nicely.",
  "meaning": "A mirrored view of the scene drawn for one flat reflective surface.",
  "tags": "mirror floor water glossy",
  "key": "planar-reflections",
  "topic": "Reflections"
 },
 {
  "cat": "Graphics",
  "word": "Ray-traced reflections",
  "how": "ray trayst ri-FLEK-shuhnz",
  "joke": "Finally, a reason for the fans to scream too.",
  "meaning": "Follow reflected rays into the scene to find what a surface reflects, even off screen.",
  "tags": "raytracing realistic mirror",
  "key": "ray-traced-reflections",
  "topic": "Reflections",
  "related": {
   "Graphics": "Ray Tracing & Path Tracing"
  },
  "aka": "RT reflections"
 },
 {
  "cat": "Graphics",
  "word": "Hybrid reflections",
  "how": "HY-brid ri-FLEK-shuhnz",
  "joke": "Two methods in a trench coat.",
  "meaning": "Use screen-space reflections first, then fall back to ray tracing for missing details.",
  "tags": "ssr rt fallback",
  "key": "hybrid-reflections",
  "topic": "Reflections",
  "aka": "SSR + RT fallback"
 },
 {
  "cat": "Graphics",
  "word": "Stochastic SSR",
  "how": "stuh-KAS-tik ess ess AR",
  "joke": "The floor is doing statistics.",
  "meaning": "Randomly sample screen-space reflection directions to approximate rough surfaces, then filter the noise.",
  "tags": "random blurry reflections",
  "key": "stochastic-ssr",
  "topic": "Reflections"
 },
 {
  "cat": "Graphics",
  "word": "Fresnel effect",
  "how": "fruh-NEL ih-FEKT",
  "joke": "Fresno is in California. We’re doing water.",
  "meaning": "Water and glass reflect more light when seen at a shallow angle.",
  "tags": "fresno shiny glass lake",
  "key": "fresnel-effect",
  "topic": "Reflections",
  "aka": "Fresnel"
 },
 {
  "cat": "Graphics",
  "word": "Specular highlights",
  "how": "SPEK-yuh-ler HY-lyts",
  "joke": "Our grape has a ring light.",
  "meaning": "Bright reflections of light sources on a surface.",
  "tags": "shiny reflections light",
  "key": "specular-highlights",
  "topic": "Reflections"
 },
 {
  "cat": "Graphics",
  "word": "Specular anti-aliasing",
  "how": "SPEK-yuh-ler an-tee AY-lee-uh-sing",
  "joke": "The chain mail has stopped broadcasting Morse code.",
  "meaning": "Reduce the flicker of tiny bright glints as the camera moves.",
  "tags": "shimmer glitter sparkles",
  "key": "specular-anti-aliasing",
  "topic": "Reflections"
 },
 {
  "cat": "Graphics",
  "word": "Inline ray tracing",
  "how": "IN-lyne ray TRAY-sing",
  "joke": "Just one little ray. As a treat.",
  "meaning": "Run a ray query inside an existing shader to check what it hits.",
  "tags": "light shadow reflection query",
  "key": "inline-ray-tracing",
  "topic": "Ray Tracing & Path Tracing",
  "aka": "Ray queries"
 },
 {
  "cat": "Graphics",
  "word": "Bounding volume hierarchy",
  "how": "BOWN-ding VOL-yoom HY-uh-rahr-kee",
  "joke": "Boxes in boxes. Your GPU is moving house.",
  "meaning": "Nested bounds group nearby objects so a ray can skip whole groups it misses.",
  "tags": "bvh ray tracing optimization",
  "key": "bounding-volume-hierarchy",
  "topic": "Ray Tracing & Path Tracing",
  "aka": "BVH"
 },
 {
  "cat": "Graphics",
  "word": "Horizon-based occlusion",
  "how": "huh-RY-zuhn bayst uh-KLOO-zhuhn",
  "joke": "Somebody tell the canyon it’s blocking the sun.",
  "meaning": "Estimate ambient shading by measuring how much nearby geometry blocks the horizon.",
  "tags": "hbao ambient occlusion depth",
  "key": "horizon-based-occlusion",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "Volumetric scattering",
  "how": "vol-yuh-MET-rik SKAT-er-ing",
  "joke": "The air has a rendering budget now.",
  "meaning": "Light scatters in fog, dust or smoke, making shafts of light visible.",
  "tags": "god rays atmosphere cinematic haze",
  "key": "volumetric-scattering",
  "topic": "Rendering basics"
 },
 {
  "cat": "Graphics",
  "word": "Anisotropic filtering",
  "how": "an-eye-suh-TROP-ik FIL-ter-ing",
  "joke": "The road got glasses.",
  "meaning": "Keep textures sharp when looking across them at a steep angle.",
  "tags": "af textures blurry road",
  "key": "anisotropic-filtering",
  "topic": "Rendering basics"
 },
 {
  "cat": "Graphics",
  "word": "Temporal anti-aliasing",
  "how": "TEM-puh-ruhl an-tee AY-lee-uh-sing",
  "joke": "Consulting the past to fix these stairs.",
  "meaning": "Blend samples across frames to smooth jagged edges and reduce shimmering.",
  "tags": "taa flicker edges",
  "key": "temporal-anti-aliasing",
  "topic": "Anti-Aliasing & Upscaling",
  "aka": "TAA"
 },
 {
  "cat": "Graphics",
  "word": "Chromatic aberration",
  "how": "kroh-MAT-ik ab-uh-RAY-shuhn",
  "joke": "Paid $2,000 to simulate a $7 lens.",
  "meaning": "Color fringes appear where a lens focuses colors differently, often near image edges.",
  "tags": "camera retro fringe cinematic",
  "key": "chromatic-aberration",
  "topic": "Rendering basics",
  "related": {
   "Cinematography": "Post-Processing & Camera"
  }
 },
 {
  "cat": "Games",
  "word": "Inverse kinematics",
  "how": "in-VURS kin-uh-MAT-iks",
  "joke": "Feet have agreed to meet the stairs.",
  "meaning": "Work backward from a hand or foot position to find the joint angles that reach it.",
  "tags": "feet animation ik stairs",
  "key": "inverse-kinematics",
  "topic": "Mechanics",
  "related": {
   "Animation": "Animation & Characters"
  },
  "aka": "IK"
 },
 {
  "cat": "Games",
  "word": "Procedural generation",
  "how": "pruh-SEE-jer-uhl jen-uh-RAY-shuhn",
  "joke": "Infinite caves. One mushroom.",
  "meaning": "Create levels or objects from rules and inputs instead of placing every detail by hand.",
  "tags": "random seed terrain generation",
  "key": "procedural-generation",
  "topic": "Mechanics",
  "related": {
   "Worlds": "World Building"
  },
  "aka": "Procedural content generation · PCG"
 },
 {
  "cat": "Games",
  "word": "Client-side prediction",
  "how": "KLY-uhnt syd pri-DIK-shuhn",
  "joke": "I’m already there. Tell the server.",
  "meaning": "Simulate your input locally before the server confirms the result, then reconcile any differences.",
  "tags": "network lag rubber band multiplayer",
  "key": "client-side-prediction",
  "topic": "Mechanics"
 },
 {
  "cat": "SaaS",
  "word": "Multi-tenancy",
  "how": "MUL-tee TEN-uhn-see",
  "joke": "One building. Please lock the bathrooms.",
  "meaning": "Multiple customers share a running application while their data and settings stay separate.",
  "tags": "b2b organizations teams workspaces",
  "key": "multi-tenancy",
  "topic": "APIs & reliability"
 },
 {
  "cat": "SaaS",
  "word": "Eventual consistency",
  "how": "ih-VEN-choo-uhl kuhn-SIS-tuhn-see",
  "joke": "Your new profile photo is still in customs.",
  "meaning": "If updates stop, replicas eventually agree even if reads briefly return older data.",
  "tags": "sync lag stale cache distributed",
  "key": "eventual-consistency",
  "topic": "APIs & reliability"
 },
 {
  "cat": "SaaS",
  "word": "Exponential backoff",
  "how": "ek-spuh-NEN-shuhl BAK-awf",
  "joke": "Try again. But with increasingly good manners.",
  "meaning": "Wait progressively longer between retries, usually multiplying the delay each time.",
  "tags": "retry errors api outage",
  "key": "exponential-backoff",
  "topic": "APIs & reliability"
 },
 {
  "cat": "SaaS",
  "word": "Webhook fan-out",
  "how": "WEB-hook FAN-owt",
  "joke": "One invoice. Six departments notified.",
  "meaning": "Deliver one event to multiple subscribed endpoints.",
  "tags": "api integration async message",
  "key": "webhook-fan-out",
  "topic": "APIs & reliability"
 },
 {
  "cat": "SaaS",
  "word": "Cohort retention",
  "how": "KOH-hort ri-TEN-shuhn",
  "joke": "Did anyone from last Tuesday come back?",
  "meaning": "Track how many users with a shared starting point keep returning over time.",
  "tags": "churn analytics users growth",
  "key": "cohort-retention",
  "topic": "Onboarding & retention"
 },
 {
  "cat": "Design",
  "word": "Skeuomorphism",
  "how": "skyoo-uh-MOR-fiz-uhm",
  "joke": "My calendar is made of leather again.",
  "meaning": "Digital controls borrow the appearance of physical objects.",
  "tags": "realistic ui texture retro",
  "key": "skeuomorphism",
  "topic": "Design basics"
 },
 {
  "cat": "Design",
  "word": "Bézier curve",
  "how": "BEZ-ee-ay kurv",
  "joke": "Turns out the squiggle has a French name.",
  "meaning": "A curve shaped by control points, useful for vector paths and easing motion.",
  "tags": "transition easing animation bezier",
  "key": "bézier-curve",
  "topic": "Design basics"
 },
 {
  "cat": "Audio",
  "word": "Spatial occlusion",
  "how": "SPAY-shuhl uh-KLOO-zhuhn",
  "joke": "The wall is finally doing something.",
  "meaning": "In spatial audio, a wall between you and a sound can make it quieter and more muffled.",
  "tags": "spacial occlusion 3d blocked",
  "key": "spatial-occlusion",
  "topic": "Sound basics"
 },
 {
  "cat": "Audio",
  "word": "Binaural rendering",
  "how": "by-NAW-ruhl REN-der-ing",
  "joke": "I turned around. I live alone.",
  "meaning": "Simulate how sound reaches both ears to suggest a 3D position over headphones.",
  "tags": "spatial audio hrtf",
  "key": "binaural-rendering",
  "topic": "Sound basics"
 },
 {
  "cat": "Writing",
  "word": "Anaphora",
  "how": "uh-NAF-er-uh",
  "joke": "More agents. More tokens. More invoices.",
  "meaning": "Repeat the same opening at the start of successive phrases for emphasis.",
  "tags": "rhythm repeat",
  "key": "anaphora",
  "topic": "Writing basics"
 },
 {
  "cat": "Writing",
  "word": "Onomatopoeia",
  "how": "on-uh-mat-uh-PEE-uh",
  "joke": "Bonk, but with student debt.",
  "meaning": "A word that imitates the sound it describes.",
  "tags": "sound word",
  "key": "onomatopoeia",
  "topic": "Writing basics"
 },
 {
  "cat": "Graphics",
  "word": "Ambient occlusion",
  "how": "AM-bee-uhnt uh-KLOO-zhuhn",
  "joke": "Why is the couch hovering? It pays rent. Put it down.",
  "meaning": "Soft darkening where nearby surfaces block surrounding light.",
  "tags": "floating furniture shadows flat grounded contact chair desk floor",
  "key": "ambient-occlusion",
  "topic": "Shadows & Occlusion",
  "aka": "AO"
 },
 {
  "cat": "Games",
  "word": "Coyote time",
  "how": "ky-OH-tee time",
  "joke": "I PRESSED JUMP. Check the tapes.",
  "meaning": "A tiny grace period when you can still jump after leaving a ledge.",
  "tags": "late platformer edge unresponsive missed unfair jump",
  "key": "coyote-time",
  "topic": "Game Feel"
 },
 {
  "cat": "SaaS",
  "word": "Optimistic UI",
  "how": "op-tuh-MIS-tik yoo-EYE",
  "joke": "I liked a post. Why are we calling a meeting in Virginia?",
  "meaning": "Show the change immediately while the server catches up.",
  "tags": "slow laggy instant delay feedback loading save click",
  "key": "optimistic-ui",
  "topic": "Product & engineering"
 },
 {
  "cat": "Graphics",
  "word": "Roughness map",
  "how": "RUF-nuhs map",
  "joke": "Who buttered the entire office?",
  "meaning": "A texture that controls how blurry or sharp reflections are across a surface.",
  "tags": "why everything looks wet plastic greasy shiny gloss texture realistic floor",
  "key": "roughness-map",
  "topic": "Rendering basics",
  "related": {
   "Modeling": "Materials & Surfaces"
  }
 },
 {
  "cat": "Games",
  "word": "Hitstop",
  "how": "HIT-stop",
  "joke": "I punched a fridge and it felt like unsubscribing.",
  "meaning": "A split-second freeze on impact that gives a hit more weight.",
  "tags": "punch impact weak weight feel juicy combat",
  "key": "hitstop",
  "topic": "Game Feel",
  "aka": "Hit stop"
 },
 {
  "cat": "SaaS",
  "word": "Empty state",
  "how": "EMP-tee stayt",
  "joke": "I made an account and got a white rectangle.",
  "meaning": "What a screen shows before there’s anything to display.",
  "tags": "empty dashboard no data blank onboarding first use",
  "key": "empty-state",
  "topic": "Product & engineering"
 },
 {
  "cat": "Design",
  "word": "Visual hierarchy",
  "how": "VIZH-oo-uhl HY-uh-rahr-kee",
  "joke": "Every button thinks it’s the main character.",
  "meaning": "Size, contrast and spacing that tell your eye where to go first.",
  "tags": "busy messy clutter crowded clean premium focus better looks ass ui ux",
  "key": "visual-hierarchy",
  "topic": "Design basics"
 },
 {
  "cat": "Audio",
  "word": "Ducking",
  "how": "DUK-ing",
  "joke": "The lore is losing a fistfight with the soundtrack.",
  "meaning": "One sound automatically gets quieter when another comes in.",
  "tags": "voice hear speech loud mix volume talking",
  "key": "ducking",
  "topic": "Sound basics"
 },
 {
  "cat": "Writing",
  "word": "Active voice",
  "how": "AK-tiv voys",
  "joke": "“Mistakes were made.” Cool. By which one of you?",
  "meaning": "Put the person doing the thing in the subject position.",
  "tags": "passive blame vague human direct copy text",
  "key": "active-voice",
  "topic": "Writing basics"
 },
 {
  "cat": "Games",
  "word": "Input buffering",
  "how": "IN-put BUF-er-ing",
  "joke": "My spacebar has witnesses.",
  "meaning": "Remember a button press made a little too early and use it when the move becomes legal.",
  "tags": "jump early lag missed inputs combo movement unresponsive",
  "key": "input-buffering",
  "topic": "Game Feel"
 },
 {
  "cat": "SaaS",
  "word": "Idempotency",
  "how": "eye-dem-POH-tuhn-see",
  "joke": "I double-clicked and now I own two annual plans.",
  "meaning": "Repeating the same request has the same effect as sending it once.",
  "tags": "duplicate charge double click payment twice retry billing",
  "key": "idempotency",
  "topic": "APIs & reliability"
 },
 {
  "cat": "Design",
  "word": "Kerning",
  "how": "KUR-ning",
  "joke": "Why are the A and V getting divorced?",
  "meaning": "Fine-tuning the space between a particular pair of letters.",
  "tags": "font spacing letters typography logo",
  "key": "kerning",
  "topic": "Design basics"
 },
 {
  "cat": "Audio",
  "word": "Foley",
  "how": "FOH-lee",
  "joke": "My guy is sprinting through gravel in airplane mode.",
  "meaning": "Recorded everyday sounds performed to match on-screen action.",
  "tags": "walking silent footsteps realistic sound effects",
  "key": "foley",
  "topic": "Sound basics"
 },
 {
  "cat": "Writing",
  "word": "Microcopy",
  "how": "MY-kroh-kop-ee",
  "joke": "“Are you sure?” I wasn’t even sure before you asked.",
  "meaning": "Small bits of interface text that help people make decisions.",
  "tags": "ux ui button copy text form dialog",
  "key": "microcopy",
  "topic": "Writing basics"
 },
 {
  "cat": "Graphics",
  "word": "Global illumination",
  "how": "GLOH-buhl ih-loo-muh-NAY-shuhn",
  "joke": "The sun came in the window and stopped working.",
  "meaning": "Simulate light bouncing between surfaces so even places outside direct light pick up brightness and color.",
  "tags": "dark room interior indirect light flat real realistic office",
  "key": "global-illumination",
  "topic": "Lighting",
  "aka": "GI"
 },
 {
  "cat": "Games",
  "word": "Diegetic UI",
  "how": "dy-uh-JET-ik yoo-EYE",
  "joke": "I’m exploring a cave with fourteen browser tabs on my face.",
  "meaning": "Information shown on objects that belong to the game world.",
  "tags": "immersive hud screen too much stuff interface clutter menus",
  "key": "diegetic-ui",
  "topic": "Mechanics"
 },
 {
  "cat": "SaaS",
  "word": "Debouncing",
  "how": "dee-BOWN-sing",
  "joke": "I typed “cat” and the server looked up C, CA and CAT.",
  "meaning": "Wait for a short pause before acting on a burst of events.",
  "tags": "slow search typing calls requests many performance api",
  "key": "debouncing",
  "topic": "Product & engineering"
 },
 {
  "cat": "Design",
  "word": "Whitespace",
  "how": "WYTE-spays",
  "joke": "Give the pricing page a minute alone.",
  "meaning": "Empty space that groups related elements and separates unrelated ones.",
  "tags": "cramped tight clean spacing gap padding premium breathing room",
  "key": "whitespace",
  "topic": "Design basics"
 },
 {
  "cat": "Audio",
  "word": "Reverb",
  "how": "REE-vurb",
  "joke": "This cathedral sounds like the inside of a sock.",
  "meaning": "The trail of reflections that tells your ears how big a space is.",
  "tags": "echo room space dry hall church",
  "key": "reverb",
  "topic": "Sound basics"
 },
 {
  "cat": "Writing",
  "word": "Specificity",
  "how": "spes-uh-FIS-uh-tee",
  "joke": "“Unlock seamless productivity.” Sir, it’s a timer.",
  "meaning": "Naming the exact action, object or outcome instead of making a vague promise.",
  "tags": "generic ai slop vague marketing copy landing page better human",
  "key": "specificity",
  "topic": "Writing basics"
 },
 {
  "cat": "Games",
  "word": "Camera damping",
  "how": "KAM-ruh DAM-ping",
  "joke": "The camera is attached to his teeth.",
  "meaning": "Smoothing that eases the camera toward its target.",
  "tags": "jerky jitter shaky smooth tracking follow nausea motion",
  "key": "camera-damping",
  "topic": "Game Feel",
  "aka": "Camera lag · Smoothing"
 },
 {
  "cat": "SaaS",
  "word": "Skeleton screen",
  "how": "SKEL-uh-tuhn skreen",
  "joke": "I’ve seen this spinner more than my family.",
  "meaning": "Placeholders that match the shape of the content being loaded.",
  "tags": "spinner slow waiting blank loading jump",
  "key": "skeleton-screen",
  "topic": "Product & engineering"
 },
 {
  "cat": "Design",
  "word": "Progressive disclosure",
  "how": "pruh-GRES-iv dis-KLOH-zher",
  "joke": "I just want to export a PNG. Why am I in a cockpit?",
  "meaning": "Reveal advanced options only when someone needs them.",
  "tags": "overwhelming settings complicated clutter simple clean",
  "key": "progressive-disclosure",
  "topic": "Design basics"
 },
 {
  "cat": "Audio",
  "word": "Clipping",
  "how": "KLIP-ing",
  "joke": "I laughed once and the microphone turned into a fax machine.",
  "meaning": "Distortion when a signal exceeds the level a system can handle.",
  "tags": "distorted broken loud mic crackle peaks",
  "key": "clipping",
  "topic": "Sound basics"
 },
 {
  "cat": "Writing",
  "word": "Parallelism",
  "how": "PAIR-uh-lel-iz-uhm",
  "joke": "Create a file. Editing a file. The deletion experience.",
  "meaning": "Matching grammar across items that do the same kind of job.",
  "tags": "inconsistent list grammar rhythm menu labels",
  "key": "parallelism",
  "topic": "Writing basics"
 },
 {
  "cat": "Graphics",
  "word": "Depth of field",
  "how": "depth uhv FEELD",
  "joke": "Why can I read a parking ticket three miles away?",
  "meaning": "The range of distances that look sharp in an image.",
  "tags": "blur blurry focus bokeh cinematic camera lens",
  "key": "depth-of-field",
  "topic": "Rendering basics",
  "related": {
   "Cinematography": "Post-Processing & Camera"
  },
  "aka": "DoF"
 },
 {
  "cat": "Games",
  "word": "Game juice",
  "how": "gaym JOOS",
  "joke": "I picked up a rare item. The number changed. Incredible.",
  "meaning": "Small bursts of feedback that make actions feel satisfying.",
  "tags": "boring rewarding satisfying feedback feel fun juicy",
  "key": "game-juice",
  "topic": "Game Feel",
  "aka": "Juice"
 },
 {
  "cat": "SaaS",
  "word": "Feature flag",
  "how": "FEE-cher flag",
  "joke": "Can we ruin Tuesday for just five people first?",
  "meaning": "A switch that enables a feature for some users without a new deployment.",
  "tags": "rollout beta testing release gradual deploy",
  "key": "feature-flag",
  "topic": "Product & engineering"
 },
 {
  "cat": "Design",
  "word": "Affordance",
  "how": "uh-FOR-duhns",
  "joke": "Apparently the gray rectangle was a button. Huge if true.",
  "meaning": "An action an object makes possible, such as pressing or dragging.",
  "tags": "clickable confusing looks disabled drag ux",
  "key": "affordance",
  "topic": "Design basics"
 },
 {
  "cat": "Audio",
  "word": "Crossfade",
  "how": "KRAWS-fayd",
  "joke": "The music changed rooms before I did.",
  "meaning": "One sound fades out while the next fades in.",
  "tags": "abrupt transition switch smooth music",
  "key": "crossfade",
  "topic": "Sound basics"
 },
 {
  "cat": "Writing",
  "word": "Inverted pyramid",
  "how": "in-VUR-tid PEER-uh-mid",
  "joke": "Five paragraphs in. Is the server up or down?",
  "meaning": "Lead with the most important fact, then add context in decreasing order of importance.",
  "tags": "long buried lede news announcement concise short",
  "key": "inverted-pyramid",
  "topic": "Writing basics"
 },
 {
  "cat": "Graphics",
  "word": "Subsurface scattering",
  "how": "sub-SUR-fis SKAT-er-ing",
  "joke": "Our protagonist is made of discount candle wax.",
  "meaning": "Light enters a material, spreads inside it and exits nearby.",
  "tags": "skin realistic plastic face wax translucent flesh",
  "key": "subsurface-scattering",
  "topic": "Rendering basics",
  "related": {
   "Modeling": "Materials & Surfaces"
  },
  "aka": "SSS"
 },
 {
  "cat": "Games",
  "word": "Squash and stretch",
  "how": "skwosh and STRECH",
  "joke": "The slime lands like a company laptop.",
  "meaning": "Deforming a shape to sell motion and weight while keeping its apparent volume.",
  "tags": "bounce bouncy animation stiff weight landing",
  "key": "squash-and-stretch",
  "topic": "Game Feel",
  "aka": "Squash & stretch"
 },
 {
  "cat": "SaaS",
  "word": "Audit log",
  "how": "AW-dit log",
  "joke": "Somebody renamed Production to Production Final FINAL.",
  "meaning": "A history of who changed what and when.",
  "tags": "history changes who deleted tracking activity records",
  "key": "audit-log",
  "topic": "Product & engineering"
 },
 {
  "cat": "Design",
  "word": "Tabular figures",
  "how": "TAB-yuh-ler FIG-yerz",
  "joke": "The revenue counter does a little dance every time we lose a dollar.",
  "meaning": "Digits that all take up the same width.",
  "tags": "numbers jumping jitter dashboard table typography alignment",
  "key": "tabular-figures",
  "topic": "Design basics"
 },
 {
  "cat": "Audio",
  "word": "Dynamic range",
  "how": "dy-NAM-ik raynj",
  "joke": "Dialogue at 2%. Door closing at IMAX.",
  "meaning": "The gap between the quietest and loudest parts of a sound.",
  "tags": "quiet loud volume uneven compressor sound mix",
  "key": "dynamic-range",
  "topic": "Sound basics"
 },
 {
  "cat": "Writing",
  "word": "Bathos",
  "how": "BAY-thoss",
  "joke": "I came. I saw. I accepted all cookies.",
  "meaning": "A sudden drop from grand language to something hilariously ordinary.",
  "tags": "funny humor joke comedy anticlimax",
  "key": "bathos",
  "topic": "Writing basics"
 },
 {
  "cat": "Graphics",
  "word": "Normal map",
  "how": "NOR-muhl map",
  "joke": "This brick wall is a JPEG with a mortgage.",
  "meaning": "A texture that changes how light hits a surface to suggest fine bumps.",
  "tags": "flat bumpy detail texture wall lighting",
  "key": "normal-map",
  "topic": "Rendering basics",
  "related": {
   "Modeling": "Materials & Surfaces"
  }
 },
 {
  "cat": "Games",
  "word": "Dead zone",
  "how": "ded zohn",
  "joke": "I put the controller down and he left town.",
  "meaning": "A small range of stick movement around center that the game ignores.",
  "tags": "drift controller joystick walking itself",
  "key": "dead-zone",
  "topic": "Mechanics"
 },
 {
  "cat": "SaaS",
  "word": "Undo window",
  "how": "un-DOO WIN-doh",
  "joke": "That was the wrong spreadsheet and I have become religious.",
  "meaning": "A short period when someone can reverse an action.",
  "tags": "mistake recover accidental delete",
  "key": "undo-window",
  "topic": "Product & engineering"
 },
 {
  "cat": "Design",
  "word": "Optical alignment",
  "how": "OP-ti-kuhl uh-LYNE-muhnt",
  "joke": "It’s centered mathematically. My eyes have filed an appeal.",
  "meaning": "Positioning something by how balanced it looks to the eye.",
  "tags": "icon off center uneven spacing balance",
  "key": "optical-alignment",
  "topic": "Design basics"
 },
 {
  "cat": "Audio",
  "word": "Stereo panning",
  "how": "STAIR-ee-oh PAN-ing",
  "joke": "The train went left. Both ears disagree.",
  "meaning": "Placing a sound between the left and right channels.",
  "tags": "direction left right headphones space spatial",
  "key": "stereo-panning",
  "topic": "Sound basics"
 },
 {
  "cat": "Writing",
  "word": "Hedging",
  "how": "HEJ-ing",
  "joke": "We might potentially be somewhat ready to possibly ship.",
  "meaning": "Language that softens a claim or signals uncertainty.",
  "tags": "weak confidence vague maybe concise shorter",
  "key": "hedging",
  "topic": "Writing basics"
 },
 {
  "cat": "Games",
  "word": "Parallax",
  "how": "PAIR-uh-laks",
  "joke": "Why is the mountain chasing me?",
  "meaning": "Nearby scenery appears to move faster than the distant background.",
  "tags": "background layers distant depth flat scrolling 2d",
  "key": "parallax",
  "topic": "Mechanics"
 },
 {
  "cat": "SaaS",
  "word": "Pagination",
  "how": "paj-uh-NAY-shuhn",
  "joke": "Good news. All 80,000 invoices are on this page.",
  "meaning": "Splitting a long list into smaller pages.",
  "tags": "long list many rows slow infinite scroll table",
  "key": "pagination",
  "topic": "APIs & reliability"
 },
 {
  "cat": "Enterprise",
  "word": "OIDC",
  "how": "oh eye dee SEE",
  "joke": "CHAT, GOOGLE KNOWS IT’S ME. TELL THE OTHER WEBSITE.",
  "meaning": "OpenID Connect lets an app verify who signed in through an identity provider. It builds on OAuth 2.0.",
  "tags": "open id login authentication single sign on",
  "key": "oidc",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "RBAC",
  "how": "AR-back",
  "joke": "I made chat a moderator. Why can they run payroll?",
  "meaning": "Role-based access control gives people permissions through roles like viewer, editor or billing admin.",
  "tags": "authorization roles access permissions",
  "key": "rbac",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "SAML",
  "how": "SAM-uhl",
  "joke": "My employer sent a signed XML document confirming I’m Dave.",
  "meaning": "Security Assertion Markup Language lets an identity provider tell an app who signed in, often for enterprise single sign-on.",
  "tags": "xml federation login authentication",
  "key": "saml",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "SCIM",
  "how": "skim",
  "joke": "We fired all 46 agents. Please tell the other 45 apps.",
  "meaning": "System for Cross-domain Identity Management lets a directory sync users and groups with other apps.",
  "tags": "provisioning deprovisioning onboarding offboarding directory",
  "key": "scim",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "SSO",
  "how": "ess ess OH",
  "joke": "One login to open every app I’m avoiding.",
  "meaning": "Single sign-on lets you sign in once to reach multiple connected apps.",
  "tags": "identity login federation",
  "key": "sso",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "OAuth 2.0",
  "how": "OH-awth two point OH",
  "joke": "You may see when I’m free. You may not become me.",
  "meaning": "An authorization framework that lets one app grant another limited access to resources, such as a calendar.",
  "tags": "oauth2 delegation scope delegated authorization",
  "key": "oauth-2.0",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "ABAC",
  "how": "AY-back",
  "joke": "You’re a manager, but are you a manager in Belgium on a Tuesday?",
  "meaning": "Attribute-based access control checks facts about the user, resource, action and context against a policy.",
  "tags": "permissions authorization policies",
  "key": "abac",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "ReBAC",
  "how": "REE-back",
  "joke": "He’s my boss’s boss’s boss. It’s still my spreadsheet.",
  "meaning": "Relationship-based access control uses connections like ownership, team membership and sharing to decide who gets access.",
  "tags": "authorization permissions graph",
  "key": "rebac",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "MFA",
  "how": "em eff AY",
  "joke": "My phone is downstairs. I guess I’m done working.",
  "meaning": "Multi-factor authentication requires different kinds of proof, such as something you know and something you have.",
  "tags": "2fa verification login",
  "key": "mfa",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "IAM",
  "how": "eye ay EM",
  "joke": "Who am I? What can I do? Finally, software for that.",
  "meaning": "Identity and access management covers how an organization manages identities and what they can access.",
  "tags": "users accounts permissions",
  "key": "iam",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "IdP",
  "how": "eye dee PEE",
  "joke": "The guy at the door who actually recognizes me.",
  "meaning": "An identity provider verifies users and shares sign-in information with connected apps.",
  "tags": "identity login sso authentication",
  "key": "idp",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "JIT provisioning",
  "how": "jit pruh-VIZH-uhn-ing",
  "joke": "Your account did not exist until you observed it.",
  "meaning": "Just-in-time provisioning creates a user’s account when they first sign in through a trusted provider.",
  "tags": "onboarding identity sso",
  "key": "jit-provisioning",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "Access review",
  "how": "AK-sess ri-VYOO",
  "joke": "Why does the wedding photographer still have Jira?",
  "meaning": "A periodic check that people still need the permissions they have.",
  "tags": "certification recertification audit governance",
  "key": "access-review",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "Separation of duties",
  "how": "sep-uh-RAY-shuhn uhv DOO-teez",
  "joke": "Apparently I can’t approve my own $80,000 gaming chair.",
  "meaning": "Split sensitive tasks across different people. One person submits an expense and another approves it.",
  "tags": "sod segregation of duties compliance approvals",
  "key": "separation-of-duties",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "Least privilege",
  "how": "leest PRIV-uh-lij",
  "joke": "The intern wanted dark mode. Who gave him the company?",
  "meaning": "Give a person or service only the access needed for its work.",
  "tags": "principle of permissions policy",
  "key": "least-privilege",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "Tenant isolation",
  "how": "TEN-uhnt eye-suh-LAY-shuhn",
  "joke": "Same cloud. Separate underwear drawers.",
  "meaning": "Keep each customer’s data and resources separate inside a shared service.",
  "tags": "multi tenancy b2b organizations",
  "key": "tenant-isolation",
  "topic": "Identity & infrastructure"
 },
 {
  "cat": "Enterprise",
  "word": "Data residency",
  "how": "DAY-tuh REZ-ih-duhn-see",
  "joke": "My spreadsheet lives in Frankfurt. I’ve never been.",
  "meaning": "The geographic location where a service stores data.",
  "tags": "region location hosting",
  "key": "data-residency",
  "topic": "Identity & infrastructure"
 },
 {
  "cat": "Enterprise",
  "word": "Data retention",
  "how": "DAY-tuh ri-TEN-shuhn",
  "joke": "That Slack message from 2017 has a better pension than I do.",
  "meaning": "A policy defining how long to keep information and what happens when that time ends.",
  "tags": "deletion archive lifecycle",
  "key": "data-retention",
  "topic": "Identity & infrastructure"
 },
 {
  "cat": "Enterprise",
  "word": "BYOK",
  "how": "bee why oh KAY",
  "joke": "The cloud came unfurnished.",
  "meaning": "Bring your own key lets a customer supply an encryption key for a service to use.",
  "tags": "kms encryption customer managed keys",
  "key": "byok",
  "topic": "Identity & infrastructure"
 },
 {
  "cat": "Enterprise",
  "word": "DLP",
  "how": "dee el PEE",
  "joke": "Outlook just asked if I really meant to send payroll to the dentist.",
  "meaning": "Data loss prevention identifies sensitive information and helps prevent unintended sharing.",
  "tags": "compliance classification",
  "key": "dlp",
  "topic": "Identity & infrastructure"
 },
 {
  "cat": "Enterprise",
  "word": "SIEM",
  "how": "sim",
  "joke": "One dashboard to tell me it’s 3 a.m. in seven time zones.",
  "meaning": "Security information and event management brings security events from multiple systems together for analysis.",
  "tags": "logs security operations",
  "key": "siem",
  "topic": "Identity & infrastructure"
 },
 {
  "cat": "Enterprise",
  "word": "SOC 2",
  "how": "sock TOO",
  "joke": "The auditor wants evidence. Can I send him the vibe?",
  "meaning": "A System and Organization Controls 2 report describes an independent auditor’s assessment of a service provider’s controls.",
  "tags": "soc2 compliance audit trust services",
  "key": "soc-2",
  "topic": "Identity & infrastructure"
 },
 {
  "cat": "Enterprise",
  "word": "ISO 27001",
  "how": "EYE-soh twenty-seven thousand ONE",
  "joke": "We have a policy for writing policies. I wrote it.",
  "meaning": "An international standard for setting up and improving an information security management system.",
  "tags": "iso27001 isms compliance certification",
  "key": "iso-27001",
  "topic": "Identity & infrastructure"
 },
 {
  "cat": "Enterprise",
  "word": "BYOC",
  "how": "bee why oh SEE",
  "joke": "We supply the software. You supply the terrifying cloud bill.",
  "meaning": "Bring your own cloud means the software runs in the customer’s cloud account.",
  "tags": "deployment hosting infrastructure",
  "key": "byoc",
  "topic": "Identity & infrastructure"
 },
 {
  "cat": "Enterprise",
  "word": "SLA",
  "how": "ess el AY",
  "joke": "We said “basically always” and Legal added decimals.",
  "meaning": "A service level agreement defines commitments to a customer and what happens if the provider misses them.",
  "tags": "uptime contract credits availability",
  "key": "sla",
  "topic": "Reliability"
 },
 {
  "cat": "Enterprise",
  "word": "SLO",
  "how": "ess el OH",
  "joke": "We aim for 99.9%. The other 0.1% is the live demo.",
  "meaning": "A service level objective sets a target for a metric over a period, like 99.9% successful requests in 30 days.",
  "tags": "reliability uptime target",
  "key": "slo",
  "topic": "Reliability"
 },
 {
  "cat": "Enterprise",
  "word": "SLI",
  "how": "ess el EYE",
  "joke": "The number we check before saying “works on my machine.”",
  "meaning": "A service level indicator measures actual service behavior, such as the fraction of requests that succeeded.",
  "tags": "metric latency uptime reliability",
  "key": "sli",
  "topic": "Reliability"
 },
 {
  "cat": "Enterprise",
  "word": "RTO",
  "how": "ar tee OH",
  "joke": "How long can I keep saying “almost back” on the status page?",
  "meaning": "Recovery time objective is the target maximum downtime after a disruption.",
  "tags": "outage disaster recovery continuity",
  "key": "rto",
  "topic": "Reliability"
 },
 {
  "cat": "Enterprise",
  "word": "RPO",
  "how": "ar pee OH",
  "joke": "How much of this morning are we prepared to type again?",
  "meaning": "Recovery point objective sets how much recent data loss is tolerable, measured in time.",
  "tags": "backup disaster recovery continuity",
  "key": "rpo",
  "topic": "Reliability"
 },
 {
  "cat": "Enterprise",
  "word": "High availability",
  "how": "high uh-vay-luh-BIL-uh-tee",
  "joke": "Two servers because one of them has plans this weekend.",
  "meaning": "Designing a service to stay available through failures, often with redundant components.",
  "tags": "ha uptime failover redundancy",
  "key": "high-availability",
  "topic": "Reliability"
 },
 {
  "cat": "Enterprise",
  "word": "Disaster recovery",
  "how": "dih-ZAS-ter ri-KUV-uh-ree",
  "joke": "The backup worked. The restore is where the plot thickens.",
  "meaning": "The plans and systems for restoring services and data after a major disruption.",
  "tags": "dr backups business continuity failover",
  "key": "disaster-recovery",
  "topic": "Reliability"
 },
 {
  "cat": "Enterprise",
  "word": "On-prem",
  "how": "on PREM",
  "joke": "The cloud is down the hall. It’s very loud.",
  "meaning": "On-premises software runs on infrastructure at the organization’s own facilities.",
  "tags": "on premises on premise self hosted deployment",
  "key": "on-prem",
  "topic": "Identity & infrastructure"
 },
 {
  "cat": "Enterprise",
  "word": "VPC",
  "how": "vee pee SEE",
  "joke": "I put a little fence around my part of the internet.",
  "meaning": "A virtual private cloud is a logically isolated network in a public cloud.",
  "tags": "network infrastructure private networking",
  "key": "vpc",
  "topic": "Identity & infrastructure"
 },
 {
  "cat": "Enterprise",
  "word": "ERP",
  "how": "ee ar PEE",
  "joke": "I ordered a mouse. The warehouse in Düsseldorf knows.",
  "meaning": "Enterprise resource planning software connects business processes such as accounting, inventory and purchasing.",
  "tags": "sap finance operations procurement",
  "key": "erp",
  "topic": "Data & integration"
 },
 {
  "cat": "Enterprise",
  "word": "CRM",
  "how": "see ar EM",
  "joke": "I downloaded a PDF. Apparently we’re in a relationship.",
  "meaning": "Customer relationship management software tracks customers, conversations and sales opportunities.",
  "tags": "salesforce pipeline deals sales",
  "key": "crm",
  "topic": "Data & integration"
 },
 {
  "cat": "Enterprise",
  "word": "ETL",
  "how": "ee tee EL",
  "joke": "We moved a CSV three feet and now it’s a pipeline.",
  "meaning": "Extract, transform, load means taking data from a source, reshaping it and writing it to a destination.",
  "tags": "warehouse analytics integration data pipeline",
  "key": "etl",
  "topic": "Data & integration"
 },
 {
  "cat": "Enterprise",
  "word": "ESB",
  "how": "ee ess BEE",
  "joke": "The bus is late and now payroll is too.",
  "meaning": "An enterprise service bus routes and transforms messages between business applications.",
  "tags": "middleware integration routing",
  "key": "esb",
  "topic": "Data & integration"
 },
 {
  "cat": "Enterprise",
  "word": "iPaaS",
  "how": "eye PASS",
  "joke": "I dragged a line from Salesforce to SAP. Please clap.",
  "meaning": "An integration platform as a service connects apps and automates data flows through a hosted platform.",
  "tags": "connectors middleware workflow automation",
  "key": "ipaas",
  "topic": "Data & integration"
 },
 {
  "cat": "Enterprise",
  "word": "MDM",
  "how": "em dee EM",
  "joke": "My work phone has a curfew.",
  "meaning": "Mobile device management lets IT configure and manage company devices. In data teams, MDM can also mean master data management.",
  "tags": "device fleet policy endpoints",
  "key": "mdm",
  "topic": "Data & integration"
 },
 {
  "cat": "Enterprise",
  "word": "EDI",
  "how": "ee dee EYE",
  "joke": "Two companies finally agreed on what a date looks like.",
  "meaning": "Electronic data interchange lets businesses exchange documents such as purchase orders in agreed formats.",
  "tags": "supply chain invoices business procurement",
  "key": "edi",
  "topic": "Data & integration"
 },
 {
  "cat": "Cinematography",
  "word": "Dolly zoom",
  "how": "DAH-lee zoom",
  "joke": "The face stays put. The hallway has a panic attack.",
  "meaning": "Move the camera back while zooming in, or do the reverse. Keep the subject the same size as the background stretches or shrinks.",
  "tags": "",
  "key": "dolly-zoom",
  "topic": "Camera basics"
 },
 {
  "cat": "Cinematography",
  "word": "Rack focus",
  "how": "rak FOH-kuhs",
  "joke": "Focus on the engagement ring. Now focus on his other wife.",
  "meaning": "Shift the sharp focus from one subject to another during a shot.",
  "tags": "",
  "key": "rack-focus",
  "topic": "Camera basics"
 },
 {
  "cat": "Cinematography",
  "word": "Dutch angle",
  "how": "duch ANG-guhl",
  "joke": "Something is terribly wrong at this parent-teacher conference.",
  "meaning": "Tilt the camera sideways so the horizon slopes and the scene feels off balance.",
  "tags": "",
  "key": "dutch-angle",
  "topic": "Camera basics"
 },
 {
  "cat": "Cinematography",
  "word": "Anamorphic lens",
  "how": "an-uh-MOR-fik lenz",
  "joke": "One horizontal lens flare and suddenly the bus is a spaceship.",
  "meaning": "A lens that squeezes a wide view onto the sensor. Stretching the image back out can reveal oval blur and long horizontal flares.",
  "tags": "",
  "key": "anamorphic-lens",
  "topic": "Camera basics"
 },
 {
  "cat": "Cinematography",
  "word": "Tracking shot",
  "how": "TRAK-ing shot",
  "joke": "Walk with me. We have three corridors of exposition.",
  "meaning": "Move the camera through the scene, often alongside or behind a moving subject.",
  "tags": "",
  "key": "tracking-shot",
  "topic": "Camera basics"
 },
 {
  "cat": "Cinematography",
  "word": "Chiaroscuro",
  "how": "kee-ar-uh-SKYOOR-oh",
  "joke": "One lamp. One pear. One deeply troubled Italian man.",
  "meaning": "Use strong contrast between light and shadow to give faces and objects depth.",
  "tags": "",
  "key": "chiaroscuro",
  "topic": "Camera basics"
 },
 {
  "cat": "Cinematography",
  "word": "Mise-en-scène",
  "how": "meez ahn SEN",
  "joke": "That single chair facing the corner was a choice.",
  "meaning": "Everything staged in front of the camera, from lighting and props to where the actors stand.",
  "tags": "",
  "key": "mise-en-scène",
  "topic": "Camera basics"
 },
 {
  "cat": "Cinematography",
  "word": "Match cut",
  "how": "mach kut",
  "joke": "Cut from the full moon to a fried egg. Breakfast has a budget.",
  "meaning": "Cut between shots that share a shape, movement or composition to connect two scenes.",
  "tags": "",
  "key": "match-cut",
  "topic": "Camera basics"
 },
 {
  "cat": "Cinematography",
  "word": "Establishing shot",
  "how": "ih-STAB-lish-ing shot",
  "joke": "Show the Eiffel Tower so nobody thinks we’re in Ohio.",
  "meaning": "A shot that shows where the action happens and how the space fits together.",
  "tags": "",
  "key": "establishing-shot",
  "topic": "Camera basics"
 },
 {
  "cat": "Art",
  "word": "Brutalism",
  "how": "BROO-tuh-liz-uhm",
  "joke": "The building has declined your hug.",
  "meaning": "An architectural style that shows off raw materials, heavy forms and the way a building is put together.",
  "tags": "",
  "key": "brutalism",
  "topic": "Art direction"
 },
 {
  "cat": "Art",
  "word": "Bauhaus",
  "how": "BOW-howss",
  "joke": "Three shapes and a chair I cannot afford.",
  "meaning": "A German school that brought art, craft and industrial design together. Think simple geometry, clear type and functional forms.",
  "tags": "",
  "key": "bauhaus",
  "topic": "Art direction"
 },
 {
  "cat": "Art",
  "word": "Retrofuturism",
  "how": "ret-roh-FYOO-cher-iz-uhm",
  "joke": "The year is 3000. Please insert a cassette.",
  "meaning": "Picture tomorrow the way people in an earlier era imagined it. Try a lunar base with chrome trim and rotary dials.",
  "tags": "",
  "key": "retrofuturism",
  "topic": "Art direction"
 },
 {
  "cat": "Art",
  "word": "Maximalism",
  "how": "MAK-suh-muh-liz-uhm",
  "joke": "That wallpaper needs a second wallpaper.",
  "meaning": "Layer bold colors, patterns and objects so the abundance feels deliberate.",
  "tags": "",
  "key": "maximalism",
  "topic": "Art direction"
 },
 {
  "cat": "Art",
  "word": "Risograph",
  "how": "REE-zoh-graf",
  "joke": "The pink layer is two millimeters late. Perfect.",
  "meaning": "A stencil printer that lays down one ink color at a time. Expect grain, overlapping colors and slight shifts between layers.",
  "tags": "",
  "key": "risograph",
  "topic": "Art direction"
 },
 {
  "cat": "Art",
  "word": "Halftone",
  "how": "HAF-tohn",
  "joke": "Zoom in on the newspaper. Grandpa is dots.",
  "meaning": "Simulate shades with dots that vary in size or spacing.",
  "tags": "",
  "key": "halftone",
  "topic": "Art direction"
 },
 {
  "cat": "Art",
  "word": "Duotone",
  "how": "DOO-oh-tohn",
  "joke": "We blew the entire color budget on purple and orange.",
  "meaning": "Use two inks or colors to build the tonal range of an image. Try navy shadows and peach highlights.",
  "tags": "",
  "key": "duotone",
  "topic": "Art direction"
 },
 {
  "cat": "Art",
  "word": "Lithography",
  "how": "lih-THOG-ruh-fee",
  "joke": "The printer weighs 300 pounds and is a rock.",
  "meaning": "Print from a flat stone or plate using the way grease and water repel each other. A crayon drawing can keep its soft grain.",
  "tags": "",
  "key": "lithography",
  "topic": "Art direction"
 },
 {
  "cat": "Art",
  "word": "Pointillism",
  "how": "POYN-tuh-liz-uhm",
  "joke": "I’m on dot 48,000. The sky is nearly done.",
  "meaning": "Place tiny dots of separate colors side by side so they blend when viewed from a distance.",
  "tags": "",
  "key": "pointillism",
  "topic": "Art direction"
 },
 {
  "cat": "Art",
  "word": "Memphis design",
  "how": "MEM-fis dih-ZYNE",
  "joke": "The geometry teacher opened a bowling alley in 1986.",
  "meaning": "A playful 1980s design style with clashing patterns, bright colors, squiggles and offbeat geometric furniture.",
  "tags": "",
  "key": "memphis-design",
  "topic": "Art direction"
 },
 {
  "cat": "Animation",
  "word": "Anticipation",
  "how": "an-tis-uh-PAY-shuhn",
  "joke": "You have to go a little down before you go a lot up.",
  "meaning": "A small preparatory movement that helps the viewer read the next action, like crouching before a jump.",
  "key": "anticipation",
  "topic": "Animation basics",
  "related": {
   "Games": "Game Feel"
  }
 },
 {
  "cat": "Animation",
  "word": "Follow-through",
  "how": "FAH-loh throo",
  "joke": "He stopped running. His ponytail has another appointment.",
  "meaning": "Let loose parts continue moving after the main body stops.",
  "key": "follow-through",
  "topic": "Animation basics",
  "related": {
   "Games": "Game Feel"
  }
 },
 {
  "cat": "Animation",
  "word": "Secondary motion",
  "how": "SEK-uhn-dair-ee MOH-shuhn",
  "joke": "The walk says confident. The trembling coffee says otherwise.",
  "meaning": "Smaller movements support the main action, like a backpack bouncing with each step.",
  "key": "secondary-motion",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Smear frames",
  "how": "smeer fraymz",
  "joke": "Please do not pause the duck.",
  "meaning": "Stretch or repeat a moving shape for a frame or two to make a fast action read clearly.",
  "tags": "",
  "key": "smear-frames",
  "topic": "Animation basics"
 },
 {
  "cat": "Animation",
  "word": "Easing",
  "how": "EE-zing",
  "joke": "The menu arrived without crashing through the wall.",
  "meaning": "Control how speed changes during a movement. Ease out to start fast and slow down near the end.",
  "key": "easing",
  "topic": "Animation basics",
  "related": {
   "Games": "Game Feel"
  },
  "aka": "Easing curves"
 },
 {
  "cat": "Animation",
  "word": "Spring damping",
  "how": "spring DAM-ping",
  "joke": "We opened the settings panel in April. It’s still bouncing.",
  "meaning": "Damping removes energy from spring motion. Turn it up to reduce bounce or down for a wobblier landing.",
  "tags": "",
  "key": "spring-damping",
  "topic": "Animation basics"
 },
 {
  "cat": "Animation",
  "word": "Overshoot",
  "how": "OH-ver-shoot",
  "joke": "The logo missed its exit by six pixels.",
  "meaning": "Go a little past the target before settling back into place.",
  "tags": "",
  "key": "overshoot",
  "topic": "Animation basics"
 },
 {
  "cat": "Animation",
  "word": "Keyframing",
  "how": "KEE-fray-ming",
  "joke": "At frame one, a man. At frame sixty, a very flat man.",
  "meaning": "Set a property such as position or rotation at specific moments to define the main beats of a movement.",
  "tags": "",
  "key": "keyframing",
  "topic": "Animation basics"
 },
 {
  "cat": "Animation",
  "word": "Interpolation",
  "how": "in-tur-puh-LAY-shuhn",
  "joke": "The computer has kindly offered to draw Tuesday through Thursday.",
  "meaning": "Calculate the values between keyframes. Linear interpolation changes a value at a constant rate.",
  "tags": "",
  "key": "interpolation",
  "topic": "Animation basics"
 },
 {
  "cat": "Modeling",
  "word": "Retopology",
  "how": "ree-tuh-POL-uh-jee",
  "joke": "We rebuilt his face so he could blink.",
  "meaning": "Rebuild a model’s surface mesh with cleaner edge flow, often to help it bend naturally during animation.",
  "tags": "",
  "key": "retopology",
  "topic": "Modeling basics"
 },
 {
  "cat": "Modeling",
  "word": "UV unwrapping",
  "how": "yoo VEE un-RAP-ing",
  "joke": "Peel the orange. Now draw pants on it.",
  "meaning": "Lay a 3D surface out flat in texture coordinates so a 2D image can wrap around it.",
  "tags": "",
  "key": "uv-unwrapping",
  "topic": "Modeling basics"
 },
 {
  "cat": "Modeling",
  "word": "Tessellation",
  "how": "tes-uh-LAY-shuhn",
  "joke": "My laptop has identified a need for eight million smaller triangles.",
  "meaning": "Divide a surface into smaller polygons to represent curved or displaced detail.",
  "key": "tessellation",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Subdivision surfaces",
  "how": "sub-dih-VIZH-uhn SUR-fuh-siz",
  "joke": "I clicked twice and my cube became a dinner roll.",
  "meaning": "Generate a smooth surface by repeatedly refining a simpler control mesh.",
  "tags": "",
  "key": "subdivision-surfaces",
  "topic": "Modeling basics"
 },
 {
  "cat": "Modeling",
  "word": "Beveling",
  "how": "BEV-uhl-ing",
  "joke": "The desk was sharp enough to cut the light.",
  "meaning": "Cut a sharp edge into a flat chamfer or a rounded transition so it catches highlights.",
  "key": "beveling",
  "topic": "Geometry & Detail",
  "aka": "Bevel · Chamfer edges"
 },
 {
  "cat": "Modeling",
  "word": "Displacement mapping",
  "how": "dis-PLAYS-muhnt MAP-ing",
  "joke": "The mountains are legally 3D now.",
  "meaning": "Use a map to move points on a surface so the bumps can change its actual silhouette.",
  "key": "displacement-mapping",
  "topic": "Materials & Surfaces",
  "aka": "Displacement"
 },
 {
  "cat": "Modeling",
  "word": "Texture baking",
  "how": "TEKS-cher BAY-king",
  "joke": "Preheat the GPU to 4096 by 4096.",
  "meaning": "Store details such as lighting or surface normals in textures so they can be reused at render time.",
  "tags": "",
  "key": "texture-baking",
  "topic": "Modeling basics"
 },
 {
  "cat": "Modeling",
  "word": "Photogrammetry",
  "how": "foh-tuh-GRAM-uh-tree",
  "joke": "I took 183 photos of a single croissant and now it’s in the game.",
  "meaning": "Reconstruct 3D shape or measurements by matching features across overlapping photos.",
  "tags": "",
  "key": "photogrammetry",
  "topic": "Modeling basics"
 },
 {
  "cat": "Worlds",
  "word": "Environmental storytelling",
  "how": "en-vy-ruhn-MEN-tuhl STOR-ee-tel-ing",
  "joke": "A table set for two. One chair. Forty-seven unopened letters.",
  "meaning": "Let the arrangement of objects and places tell the player what happened without dialogue or a cutscene.",
  "key": "environmental-storytelling",
  "topic": "World Building"
 },
 {
  "cat": "Worlds",
  "word": "Modular kits",
  "how": "MAH-juh-ler kits",
  "joke": "The entire kingdom is six walls in different hats.",
  "meaning": "Build a set of compatible parts like corners, doors and stairs that snap together in many combinations.",
  "key": "modular-kits",
  "topic": "Building worlds",
  "related": {
   "Modeling": "Geometry & Detail"
  },
  "aka": "Modular assets"
 },
 {
  "cat": "Worlds",
  "word": "Procedural foliage",
  "how": "pruh-SEE-jer-uhl FOH-lee-ij",
  "joke": "I planted a forest with a slider. The slider is now at twelve frames per second.",
  "meaning": "Place vegetation using rules for slope, soil, shade and spacing. Try ferns near damp rocks and grass in open light.",
  "tags": "",
  "key": "procedural-foliage",
  "topic": "Building worlds"
 },
 {
  "cat": "Worlds",
  "word": "Biome blending",
  "how": "BY-ohm BLEN-ding",
  "joke": "The desert should give us a little notice before it becomes Switzerland.",
  "meaning": "Gradually mix terrain, plants and materials where two environments meet.",
  "tags": "",
  "key": "biome-blending",
  "topic": "Building worlds"
 },
 {
  "cat": "Worlds",
  "word": "Terrain erosion",
  "how": "tuh-RAYN ih-ROH-zhuhn",
  "joke": "Make the mountain look like it’s been outside.",
  "meaning": "Shape hills and valleys with the marks left by weathering and moving material, like runoff channels and gravel fans.",
  "tags": "",
  "key": "terrain-erosion",
  "topic": "Building worlds"
 },
 {
  "cat": "Worlds",
  "word": "Atmospheric perspective",
  "how": "at-muhs-FEER-ik per-SPEK-tiv",
  "joke": "The mountain is nine miles away and I can count its freckles.",
  "meaning": "Reduce contrast and shift distant colors toward the haze color to show depth.",
  "key": "atmospheric-perspective",
  "topic": "Atmosphere & Sky",
  "aka": "Aerial perspective"
 },
 {
  "cat": "Worlds",
  "word": "Desire paths",
  "how": "dih-ZY-er pathz",
  "joke": "The architect designed a beautiful curve. Dave has a train to catch.",
  "meaning": "Worn shortcuts show where people actually walk. Add a dirt track cutting across the lawn between the station and the shops.",
  "tags": "",
  "key": "desire-paths",
  "topic": "Building worlds"
 },
 {
  "cat": "Music",
  "word": "Sidechain compression",
  "how": "SYDE-chayn kuhm-PRESH-uhn",
  "joke": "The kick walks in. The bass sucks in its stomach.",
  "meaning": "Use one sound to control a compressor on another. Try lowering the bass briefly with each kick hit.",
  "tags": "",
  "key": "sidechain-compression",
  "topic": "Production basics"
 },
 {
  "cat": "Music",
  "word": "Arpeggiation",
  "how": "ar-pej-ee-AY-shuhn",
  "joke": "A chord, but everyone gets introduced separately.",
  "meaning": "Play the notes of a chord one at a time in a pattern, like C, E, G, E.",
  "tags": "",
  "key": "arpeggiation",
  "topic": "Production basics"
 },
 {
  "cat": "Music",
  "word": "Syncopation",
  "how": "sing-kuh-PAY-shuhn",
  "joke": "The beat is exactly where you left it. The bass has other plans.",
  "meaning": "Accent an unexpected part of the beat or leave a normally strong beat empty.",
  "tags": "",
  "key": "syncopation",
  "topic": "Production basics"
 },
 {
  "cat": "Music",
  "word": "Ostinato",
  "how": "os-tih-NAH-toh",
  "joke": "The pianist knows four notes and the scene is getting very tense.",
  "meaning": "Repeat a short rhythmic or melodic figure while the music around it changes.",
  "tags": "",
  "key": "ostinato",
  "topic": "Production basics"
 },
 {
  "cat": "Music",
  "word": "Polyrhythm",
  "how": "POL-ee-rith-uhm",
  "joke": "My left hand and my right hand have separate managers.",
  "meaning": "Layer different rhythmic divisions over the same span of time, like three evenly spaced claps against two taps.",
  "tags": "",
  "key": "polyrhythm",
  "topic": "Production basics"
 },
 {
  "cat": "Music",
  "word": "Granular synthesis",
  "how": "GRAN-yuh-ler SIN-thuh-sis",
  "joke": "I put a microwave beep in a blender and got the sound of space.",
  "meaning": "Slice a recording into tiny grains, then layer, stretch and rearrange them into a new sound.",
  "tags": "",
  "key": "granular-synthesis",
  "topic": "Production basics"
 },
 {
  "cat": "Music",
  "word": "Harmonic saturation",
  "how": "har-MON-ik sach-uh-RAY-shuhn",
  "joke": "Give the bass a little sunburn.",
  "meaning": "Add controlled distortion that creates extra harmonics, giving a clean sound warmth or grit.",
  "tags": "",
  "key": "harmonic-saturation",
  "topic": "Production basics"
 },
 {
  "cat": "VC",
  "word": "AI",
  "how": "ay EYE",
  "joke": "The first one tells them what we do.",
  "meaning": "Artificial intelligence. Software that can do things like recognize speech, generate text or classify images.",
  "tags": "",
  "key": "ai-take-1",
  "topic": "The pitch"
 },
 {
  "cat": "VC",
  "word": "AI",
  "how": "ay EYE",
  "joke": "The second one tells them we’re a platform.",
  "meaning": "Same two letters. This time they’re on slide four, under a diagram with twelve arrows.",
  "tags": "",
  "key": "ai-take-2",
  "topic": "The pitch"
 },
 {
  "cat": "VC",
  "word": "AI",
  "how": "ay EYE",
  "joke": "The third one summons a partner from Andreessen Horowitz.",
  "meaning": "Still artificial intelligence. You can stop clicking now. The term sheet is printing.",
  "tags": "",
  "key": "ai-take-3",
  "topic": "The pitch"
 },
 {
  "cat": "VC",
  "word": "Defensibility",
  "how": "dih-fen-suh-BIL-uh-tee",
  "joke": "What stops a guy in a hoodie from building this by Thursday?",
  "meaning": "The reasons a competitor would struggle to copy your advantage or win your customers.",
  "tags": "",
  "key": "defensibility",
  "topic": "The pitch"
 },
 {
  "cat": "VC",
  "word": "Agentic",
  "how": "ay-JEN-tik",
  "joke": "It used to be a cron job. We’re raising now.",
  "meaning": "Software that can choose and carry out steps toward a goal. Ask which decisions it actually makes.",
  "tags": "",
  "key": "agentic",
  "topic": "The pitch"
 },
 {
  "cat": "VC",
  "word": "Hypergrowth",
  "how": "HY-per-grohth",
  "joke": "We doubled our users overnight. Welcome, Dad.",
  "meaning": "Very rapid growth sustained over time. Name the metric, starting value and period so people can judge the claim.",
  "tags": "",
  "key": "hypergrowth",
  "topic": "The pitch"
 },
 {
  "cat": "VC",
  "word": "Vertical integration",
  "how": "VUR-tih-kuhl in-tuh-GRAY-shuhn",
  "joke": "We sell fries. We bought the farm. @poteto is nervous.",
  "meaning": "Bring more stages of making or distributing a product under one company’s control.",
  "tags": "",
  "key": "vertical-integration",
  "topic": "The pitch"
 },
 {
  "cat": "VC",
  "word": "Category creation",
  "how": "KAT-uh-gor-ee kree-AY-shuhn",
  "joke": "We are the world leader in browser-based potato pronunciation.",
  "meaning": "Convince buyers that a problem deserves its own class of products and its own budget.",
  "tags": "",
  "key": "category-creation",
  "topic": "The pitch"
 },
 {
  "cat": "VC",
  "word": "Proprietary data moat",
  "how": "pruh-PRY-uh-tair-ee DAY-tuh moht",
  "joke": "Nobody else has 400 hours of me saying “specular occlusion.”",
  "meaning": "A competitive advantage from data you can use to improve the product and rivals would struggle to obtain.",
  "tags": "",
  "key": "proprietary-data-moat",
  "topic": "The pitch"
 },
 {
  "cat": "VC",
  "word": "Founder-market fit",
  "how": "FOWN-der MAR-kit fit",
  "joke": "I’ve been personally inconvenienced by this exact problem since 2009.",
  "meaning": "The founder’s experience, insight or relationships give them an advantage in serving a specific market.",
  "tags": "",
  "key": "founder-market-fit",
  "topic": "The pitch"
 },
 {
  "cat": "VC",
  "word": "Inference economics",
  "how": "IN-fer-uhns ee-kuh-NOM-iks",
  "joke": "Every time someone clicks “free trial” I lose eight dollars.",
  "meaning": "Compare the cost of running a model for a task with the revenue or value that task creates.",
  "tags": "",
  "key": "inference-economics",
  "topic": "The pitch"
 },
 {
  "cat": "VC",
  "word": "Compounding flywheel",
  "how": "kuhm-POWN-ding FLY-weel",
  "joke": "I drew a circle in Keynote and now we have a growth strategy.",
  "meaning": "A feedback loop where each cycle strengthens the next. More sellers attract more buyers, who attract more sellers.",
  "tags": "",
  "key": "compounding-flywheel",
  "topic": "The pitch"
 },
 {
  "cat": "VC",
  "word": "Paradigm shift",
  "how": "PAIR-uh-dyme shift",
  "joke": "We moved the sidebar to the right.",
  "meaning": "A fundamental change in how people think about a problem or get work done.",
  "tags": "",
  "key": "paradigm-shift",
  "topic": "The pitch"
 },
 {
  "cat": "VC",
  "word": "TAM expansion",
  "how": "tam ik-SPAN-shuhn",
  "joke": "We added dark mode, which unlocks the entire night market.",
  "meaning": "Growing the total addressable market by reaching new types of buyers or solving additional problems.",
  "tags": "",
  "key": "tam-expansion",
  "topic": "The pitch"
 },
 {
  "cat": "VC",
  "word": "Pre-revenue",
  "how": "pree REV-uh-noo",
  "joke": "The checkout button opens a calendar.",
  "meaning": "The company hasn’t earned revenue yet. Keep an eye on how long that “pre” has been there.",
  "tags": "",
  "key": "pre-revenue",
  "topic": "The pitch"
 },
 {
  "cat": "Graphics",
  "word": "Real-time GI",
  "how": "REEL TYM JEE EYE",
  "joke": "Move one lamp. Reconsider the universe.",
  "meaning": "Recalculate bounced light as the scene changes.",
  "key": "real-time-gi",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Baked GI",
  "how": "BAYKT JEE EYE",
  "joke": "The sun is in the oven.",
  "meaning": "Store indirect light ahead of time for cheaper playback.",
  "key": "baked-gi",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Lightmaps",
  "how": "LYTE-maps",
  "joke": "That shadow is wallpaper.",
  "meaning": "Textures storing lighting across static surfaces.",
  "key": "lightmaps",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Light probes",
  "how": "LYT PROHBZ",
  "joke": "The teapot checks in with local authorities.",
  "meaning": "Sample lighting at points so moving objects match the room.",
  "key": "light-probes",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Irradiance volumes",
  "how": "ih-RAY-dee-uhns VAHL-yoomz",
  "joke": "A weather forecast for every spoon.",
  "meaning": "Store incoming diffuse light throughout a 3D grid.",
  "key": "irradiance-volumes",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "DDGI",
  "how": "DEE DEE JEE EYE",
  "joke": "The corner now knows you opened the fridge.",
  "meaning": "Dynamic diffuse global illumination updates probes with traced rays.",
  "key": "ddgi",
  "topic": "Lighting",
  "aka": "Dynamic diffuse global illumination"
 },
 {
  "cat": "Graphics",
  "word": "Radiance cache",
  "how": "RAY-dee-uhns KASH",
  "joke": "Yesterday’s photons, reheated.",
  "meaning": "Save incoming light estimates for reuse across nearby shading requests.",
  "key": "radiance-cache",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Surfel GI",
  "how": "SER-fehl JEE EYE",
  "joke": "The walls are texting.",
  "meaning": "Small surface samples called surfels exchange indirect light.",
  "key": "surfel-gi",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Voxel GI",
  "how": "VAHK-suhl JEE EYE",
  "joke": "Minecraft is doing the math.",
  "meaning": "Voxel GI (VXGI) estimates bounce lighting using a 3D grid of scene data.",
  "key": "voxel-gi",
  "topic": "Lighting",
  "aka": "VXGI"
 },
 {
  "cat": "Graphics",
  "word": "Screen-space GI",
  "how": "SKREEN SPAYS JEE EYE",
  "joke": "Look away to cut the electricity.",
  "meaning": "Screen-space GI (SSGI) estimates bounce light using the visible frame.",
  "key": "screen-space-gi",
  "topic": "Lighting",
  "aka": "SSGI"
 },
 {
  "cat": "Graphics",
  "word": "Lumen-style hybrid GI",
  "how": "LOO-muhn STYL HY-bruhd JEE EYE",
  "joke": "A backup sun for when you blink.",
  "meaning": "Combine screen traces with scene traces for indirect light, as in Lumen.",
  "key": "lumen-style-hybrid-gi",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Multi-bounce indirect light",
  "how": "MUHL-tee BOWNS ihn-der-EHKT LYT",
  "joke": "The photon missed its exit.",
  "meaning": "Simulate light reflecting off several surfaces in sequence.",
  "key": "multi-bounce-indirect-light",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Color bleeding",
  "how": "KUH-ler BLEE-dihng",
  "joke": "The red couch got on the ceiling.",
  "meaning": "Reflected light tints nearby objects with a surface’s color.",
  "key": "color-bleeding",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Sky light",
  "how": "SKY LYT",
  "joke": "Somebody remembered the other half of outside.",
  "meaning": "Light the scene with the surrounding sky.",
  "key": "sky-light",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Skylight occlusion",
  "how": "SKY-lyt uh-KLOO-zhuhn",
  "joke": "Indoors has been invented.",
  "meaning": "Darken surfaces where geometry blocks the sky.",
  "key": "skylight-occlusion",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Bent normals",
  "how": "BEHNT NAWR-muhlz",
  "joke": "The floor is looking for a window.",
  "meaning": "Point a normal toward the most open direction for ambient lighting.",
  "key": "bent-normals",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Spherical harmonics lighting",
  "how": "SFEHR-ih-kuhl hahr-MAH-nihks LY-tihng",
  "joke": "The sunset fits in a spreadsheet.",
  "meaning": "Approximate directional light with a compact set of coefficients.",
  "key": "spherical-harmonics-lighting",
  "topic": "Lighting",
  "aka": "SH lighting"
 },
 {
  "cat": "Graphics",
  "word": "Image-based lighting",
  "how": "IH-muhj BAYST LY-tihng",
  "joke": "The entire studio is a JPEG with ambition.",
  "meaning": "Image-based lighting (IBL) uses an environment image as a light source.",
  "key": "image-based-lighting",
  "topic": "Lighting",
  "aka": "IBL"
 },
 {
  "cat": "Graphics",
  "word": "HDRI environment lighting",
  "how": "AYCH DEE AHR EYE ihn-VY-ruhn-muhnt LY-tihng",
  "joke": "A shiny ball with a travel history.",
  "meaning": "A high dynamic range panorama lights objects and supplies reflections.",
  "key": "hdri-environment-lighting",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Physical sun and sky",
  "how": "FIH-zih-kuhl SUHN uhnd SKY",
  "joke": "One slider until Australia.",
  "meaning": "Model the sun and atmosphere together so sky color follows sun angle.",
  "key": "physical-sun-and-sky",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Directional light",
  "how": "der-EHK-shuh-nuhl LYT",
  "joke": "A torch the size of a star.",
  "meaning": "Parallel rays model a distant source like the sun.",
  "key": "directional-light",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Point, spot, rect and area lights",
  "how": "POYNT SPAHT REHKT uhnd EHR-ee-uh LYTS",
  "joke": "Bulb, flashlight, softbox. Pick your fighter.",
  "meaning": "Point lights radiate outward, spots form cones, and area lights emit across shapes such as rectangles.",
  "key": "point-spot-rect-and-area-lights",
  "topic": "Lighting",
  "aka": "Point light · Spot light · Rect light · Area light"
 },
 {
  "cat": "Graphics",
  "word": "LTC area lights",
  "how": "EHL TEE SEE EHR-ee-uh LYTS",
  "joke": "Rectangle defeats integral.",
  "meaning": "Linearly transformed cosines approximate reflections from area lights efficiently.",
  "key": "ltc-area-lights",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "IES light profiles",
  "how": "EYE EE EHS LYT PROH-fylz",
  "joke": "The lamp brought its résumé.",
  "meaning": "Photometric profiles reproduce a fixture’s measured light distribution.",
  "key": "ies-light-profiles",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Light functions, gobos, cookies",
  "how": "LYT FUHNGK-shuhnz GOH-bohz KU-keez",
  "joke": "Blinds without the window.",
  "meaning": "Project a pattern through light using a function, gobo or cookie.",
  "key": "light-functions-gobos-cookies",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Emissive lighting",
  "how": "ih-MIH-sihv LY-tihng",
  "joke": "The vending machine is carrying this scene.",
  "meaning": "Let bright materials contribute light to their surroundings.",
  "key": "emissive-lighting",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Practical lights",
  "how": "PRAK-tuh-kuhl LYTS",
  "joke": "The lamp passed its audition.",
  "meaning": "Visible working lights inside the shot.",
  "key": "practical-lights",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Motivated lighting",
  "how": "MOH-tuh-vay-tuhd LY-tihng",
  "joke": "Moonlight, courtesy of a guy on a ladder.",
  "meaning": "Make lighting appear to come from a plausible source in the scene.",
  "key": "motivated-lighting",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Three-point lighting",
  "how": "THREE POYNT LY-tihng",
  "joke": "Even the potato has a good side.",
  "meaning": "Shape a subject with key, fill and back lights.",
  "key": "three-point-lighting",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Rim light",
  "how": "RIHM LYT",
  "joke": "The boss has a sticker border.",
  "meaning": "Catch a bright outline along a subject’s edge.",
  "key": "rim-light",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Bounce card and fill light",
  "how": "BOWNS KAHRD uhnd FIHL LYT",
  "joke": "Professional cardboard.",
  "meaning": "A bounce card redirects light to fill the dark side of a subject.",
  "key": "bounce-card-and-fill-light",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Light portals",
  "how": "LYT PAWR-tuhlz",
  "joke": "Photons, please use the door.",
  "meaning": "Guide environmental light sampling toward openings like windows.",
  "key": "light-portals",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Clustered forward and deferred lighting",
  "how": "KLUH-sterd FAWR-werd uhnd dih-FERD LY-tihng",
  "joke": "Everyone at the rave gets a seating chart.",
  "meaning": "Clustered forward groups lights by viewing region. Deferred lighting uses surface data saved in an earlier pass.",
  "key": "clustered-forward-and-deferred-lighting",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Tiled lighting",
  "how": "TYLD LY-tihng",
  "joke": "The disco has districts.",
  "meaning": "Limit lighting work to the lights affecting each screen tile.",
  "key": "tiled-lighting",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Many-light sampling",
  "how": "MEH-nee LYT SAM-plihng",
  "joke": "Ask three bulbs how the others feel.",
  "meaning": "Estimate many lights from a smaller set of samples.",
  "key": "many-light-sampling",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "ReSTIR",
  "how": "ree-STER",
  "joke": "One lucky lamp wins the election.",
  "meaning": "Reuse selected light samples across pixels and frames through reservoir resampling.",
  "key": "restir",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "MegaLights-style stochastic lighting",
  "how": "MEH-guh-lyts STYL stuh-KA-stihk LY-tihng",
  "joke": "Las Vegas on a laptop.",
  "meaning": "Sample a limited number of rays per pixel to handle many dynamic lights.",
  "key": "megalights-style-stochastic-lighting",
  "topic": "Lighting",
  "aka": "Stochastic lighting"
 },
 {
  "cat": "Graphics",
  "word": "Light leaking prevention",
  "how": "LYT LEE-kihng pree-VEHN-shuhn",
  "joke": "The basement has a sunrise.",
  "meaning": "Close geometry gaps and tune probe placement or bias to keep light behind walls.",
  "key": "light-leaking-prevention",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Lux, lumens and candela",
  "how": "LUHKS LOO-muhnz uhnd kan-DEH-luh",
  "joke": "Finally, units for flashbangs.",
  "meaning": "Lumens measure light output, candela measures intensity in a direction, and lux measures light per square meter.",
  "key": "lux-lumens-and-candela",
  "topic": "Lighting",
  "aka": "Physically based light units"
 },
 {
  "cat": "Graphics",
  "word": "Kelvin color temperature",
  "how": "KEHL-vuhn KUH-ler TEHM-pruh-cher",
  "joke": "Somehow hotter means bluer.",
  "meaning": "Describe light color by temperature, from warm amber to cool blue.",
  "key": "kelvin-color-temperature",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Time-of-day lighting",
  "how": "TYM uhv DAY LY-tihng",
  "joke": "Speedrun sunset.",
  "meaning": "Drive sun position, sky and lighting from a clock.",
  "key": "time-of-day-lighting",
  "topic": "Lighting"
 },
 {
  "cat": "Graphics",
  "word": "Shadow maps",
  "how": "SHA-doh MAPS",
  "joke": "The sun has a security camera.",
  "meaning": "Compare surface depth against a depth image seen from a light.",
  "key": "shadow-maps",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "Cascaded shadow maps",
  "how": "ka-SKAY-dihd SHA-doh MAPS",
  "joke": "Four shadows in a trench coat.",
  "meaning": "Split the camera range into multiple shadow maps, reserving detail for nearby objects.",
  "key": "cascaded-shadow-maps",
  "topic": "Shadows & Occlusion",
  "aka": "CSM"
 },
 {
  "cat": "Graphics",
  "word": "Cascade blending",
  "how": "ka-SKAYD BLEHN-dihng",
  "joke": "The sidewalk stopped changing teams.",
  "meaning": "Fade between shadow map ranges to hide resolution changes.",
  "key": "cascade-blending",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "Virtual shadow maps",
  "how": "VER-choo-uhl SHA-doh MAPS",
  "joke": "Shadows on demand.",
  "meaning": "Allocate detailed shadow map pages only where needed.",
  "key": "virtual-shadow-maps",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "PCF soft shadows",
  "how": "PEE SEE EHF SAHFT SHA-dohz",
  "joke": "Blur with voting rights.",
  "meaning": "Percentage-closer filtering averages depth test results to soften shadow edges.",
  "key": "pcf-soft-shadows",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "PCSS",
  "how": "PEE SEE EHS EHS",
  "joke": "Hand puppets finally scale.",
  "meaning": "Percentage-closer soft shadows widen as the shadow moves away from its caster.",
  "key": "pcss",
  "topic": "Shadows & Occlusion",
  "aka": "Percentage-closer soft shadows"
 },
 {
  "cat": "Graphics",
  "word": "Contact shadows",
  "how": "KAHN-takt SHA-dohz",
  "joke": "The chair has landed.",
  "meaning": "Add small shadows where objects nearly touch.",
  "key": "contact-shadows",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "Screen-space shadows",
  "how": "SKREEN SPAYS SHA-dohz",
  "joke": "Off camera, everyone is innocent.",
  "meaning": "Trace against visible depth to add fine shadow detail.",
  "key": "screen-space-shadows",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "Distance field shadows",
  "how": "DIH-stuhns FEELD SHA-dohz",
  "joke": "Are we there yet, but for rays.",
  "meaning": "March through stored distances to surfaces to estimate light blockage.",
  "key": "distance-field-shadows",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "Capsule shadows",
  "how": "KAP-suhl SHA-dohz",
  "joke": "The hero is secretly sausages.",
  "meaning": "Approximate a character with rounded shapes for soft shadows.",
  "key": "capsule-shadows",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "Ray-traced shadows",
  "how": "RAY TRAYST SHA-dohz",
  "joke": "Every pixel gets a sunburn check.",
  "meaning": "Trace rays toward lights to test visibility and produce shadows.",
  "key": "ray-traced-shadows",
  "topic": "Shadows & Occlusion",
  "related": {
   "Graphics": "Ray Tracing & Path Tracing"
  },
  "aka": "RT shadows"
 },
 {
  "cat": "Graphics",
  "word": "Cloud shadows",
  "how": "KLOWD SHA-dohz",
  "joke": "The mountain is buffering sunlight.",
  "meaning": "Project moving cloud coverage onto the ground.",
  "key": "cloud-shadows",
  "topic": "Shadows & Occlusion",
  "related": {
   "Worlds": "Atmosphere & Sky"
  }
 },
 {
  "cat": "Graphics",
  "word": "Shadow bias and slope bias",
  "how": "SHA-doh BY-uhs uhnd SLOHP BY-uhs",
  "joke": "Too much and the shoes levitate.",
  "meaning": "Offset depth comparisons, optionally by surface slope, to reduce self-shadow artifacts.",
  "key": "shadow-bias-and-slope-bias",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "SSAO",
  "how": "EHS EHS AY OH",
  "joke": "Free dirt under every cupboard.",
  "meaning": "Screen-space ambient occlusion estimates local crevice darkness from visible depth.",
  "key": "ssao",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "HBAO+",
  "how": "AYCH BEE AY OH PLUHS",
  "joke": "Asmon paused here. Understandable.",
  "meaning": "Horizon-based ambient occlusion plus estimates which directions nearby surfaces block.",
  "key": "hbao-plus",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "GTAO",
  "how": "JEE TEE AY OH",
  "joke": "The floor has done the calculus.",
  "meaning": "Ground-truth ambient occlusion approximates diffuse visibility by integrating horizon angles.",
  "key": "gtao",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "Ray-traced AO",
  "how": "RAY TRAYST AY OH",
  "joke": "Investigate that suspiciously bright armpit.",
  "meaning": "Ray-traced ambient occlusion (RTAO) samples nearby geometry with rays.",
  "key": "ray-traced-ao",
  "topic": "Shadows & Occlusion",
  "aka": "RTAO"
 },
 {
  "cat": "Graphics",
  "word": "Distance field AO",
  "how": "DIH-stuhns FEELD AY OH",
  "joke": "The bookshelf finally blocks the sky.",
  "meaning": "Estimate ambient visibility using distances stored around scene geometry.",
  "key": "distance-field-ao",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "Baked AO",
  "how": "BAYKT AY OH",
  "joke": "Permanent eyeliner for a crate.",
  "meaning": "Precompute crevice shading and store it with the asset.",
  "key": "baked-ao",
  "topic": "Shadows & Occlusion"
 },
 {
  "cat": "Graphics",
  "word": "Glossy reflections",
  "how": "GLAW-see rih-FLEHK-shuhnz",
  "joke": "The mirror needs glasses.",
  "meaning": "Rough surfaces spread reflected detail into a soft image.",
  "key": "glossy-reflections",
  "topic": "Reflections"
 },
 {
  "cat": "Graphics",
  "word": "Hardware ray tracing",
  "how": "HAHRD-wehr RAY TRAY-sihng",
  "joke": "A very expensive game of laser tag.",
  "meaning": "Use dedicated GPU hardware to accelerate ray intersection tests.",
  "key": "hardware-ray-tracing",
  "topic": "Ray Tracing & Path Tracing"
 },
 {
  "cat": "Graphics",
  "word": "TLAS and BLAS",
  "how": "TEE EHL AY EHS uhnd BEE EHL AY EHS",
  "joke": "A phone book of phone books.",
  "meaning": "A top-level structure indexes instances. Bottom-level structures index their geometry.",
  "key": "tlas-and-blas",
  "topic": "Ray Tracing & Path Tracing"
 },
 {
  "cat": "Graphics",
  "word": "RT global illumination",
  "how": "AHR TEE GLOH-buhl ih-loo-muh-NAY-shuhn",
  "joke": "Even the hallway has a lighting director.",
  "meaning": "Ray-traced global illumination (RTGI) follows indirect light paths through the scene.",
  "key": "rt-global-illumination",
  "topic": "Ray Tracing & Path Tracing",
  "aka": "RTGI"
 },
 {
  "cat": "Graphics",
  "word": "RT translucency",
  "how": "AHR TEE tran-SLOO-suhn-see",
  "joke": "That shower door just cost eight frames.",
  "meaning": "Trace light through partially transparent surfaces.",
  "key": "rt-translucency",
  "topic": "Ray Tracing & Path Tracing"
 },
 {
  "cat": "Graphics",
  "word": "RT caustics",
  "how": "AHR TEE KAW-stihks",
  "joke": "The glass is setting the table on fire.",
  "meaning": "Trace concentrated light paths reflected or bent by curved surfaces.",
  "key": "rt-caustics",
  "topic": "Ray Tracing & Path Tracing"
 },
 {
  "cat": "Graphics",
  "word": "Path tracing",
  "how": "PATH TRAY-sihng",
  "joke": "Come back tomorrow for the other pixel.",
  "meaning": "Estimate illumination by sampling complete paths of bouncing light.",
  "key": "path-tracing",
  "topic": "Ray Tracing & Path Tracing"
 },
 {
  "cat": "Graphics",
  "word": "Denoising",
  "how": "dee-NOY-zihng",
  "joke": "The countertop has stopped crawling.",
  "meaning": "Remove sampling noise while preserving edges and fine detail.",
  "key": "denoising",
  "topic": "Ray Tracing & Path Tracing"
 },
 {
  "cat": "Graphics",
  "word": "SVGF",
  "how": "EHS VEE JEE EHF",
  "joke": "Yesterday’s pixel has an alibi.",
  "meaning": "Spatiotemporal variance-guided filtering combines previous frames with adaptive smoothing to denoise rays.",
  "key": "svgf",
  "topic": "Ray Tracing & Path Tracing",
  "aka": "Temporal denoiser"
 },
 {
  "cat": "Graphics",
  "word": "NRD-style denoising",
  "how": "EHN AHR DEE STYL dee-NOY-zihng",
  "joke": "One ray and a very good memory.",
  "meaning": "NVIDIA Real-Time Denoisers use spatial and temporal information to clean up sparse ray samples.",
  "key": "nrd-style-denoising",
  "topic": "Ray Tracing & Path Tracing"
 },
 {
  "cat": "Graphics",
  "word": "Importance sampling",
  "how": "ihm-PAWR-tuhns SAM-plihng",
  "joke": "Ask the sun first.",
  "meaning": "Spend more samples on directions likely to contribute more light.",
  "key": "importance-sampling",
  "topic": "Ray Tracing & Path Tracing"
 },
 {
  "cat": "Graphics",
  "word": "Blue noise sampling",
  "how": "BLOO NOYZ SAM-plihng",
  "joke": "Random, but with personal space.",
  "meaning": "Distribute sample points to avoid obvious clumps and low-frequency patterns.",
  "key": "blue-noise-sampling",
  "topic": "Ray Tracing & Path Tracing"
 },
 {
  "cat": "Modeling",
  "word": "PBR",
  "how": "PEE BEE AHR",
  "joke": "Leather survives a change of room.",
  "meaning": "Physically based rendering uses material properties that react consistently to light.",
  "key": "pbr",
  "topic": "Materials & Surfaces",
  "aka": "Physically based rendering"
 },
 {
  "cat": "Modeling",
  "word": "Metallic and roughness workflow",
  "how": "muh-TA-lihk uhnd RUHF-nuhs WERK-floh",
  "joke": "Two sliders from chalk to chrome.",
  "meaning": "Define which areas behave like metal and how sharp their reflections are.",
  "key": "metallic-and-roughness-workflow",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Albedo and base color",
  "how": "al-BEE-doh uhnd BAYS KUH-ler",
  "joke": "What color is the dress at noon?",
  "meaning": "The surface color before lighting, with metals using base color to tint reflections.",
  "key": "albedo-and-base-color",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Detail normal maps",
  "how": "dih-TAYL NAWR-muhl MAPS",
  "joke": "Pores sold separately.",
  "meaning": "Overlay fine surface directions on a larger normal map.",
  "key": "detail-normal-maps",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Height maps",
  "how": "HYT MAPS",
  "joke": "Mount Everest in black and white.",
  "meaning": "Store surface elevation as grayscale values.",
  "key": "height-maps",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Parallax occlusion mapping",
  "how": "PEHR-uh-laks uh-KLOO-zhuhn MA-pihng",
  "joke": "A brick wall with no bricks.",
  "meaning": "POM marches through a height map to fake depth as the viewer moves.",
  "key": "parallax-occlusion-mapping",
  "topic": "Materials & Surfaces",
  "aka": "POM"
 },
 {
  "cat": "Modeling",
  "word": "Micro-displacement",
  "how": "MY-kroh dihs-PLAY-smuhnt",
  "joke": "Every sesame seed gets a mortgage.",
  "meaning": "Move densely subdivided geometry to model tiny surface features.",
  "key": "micro-displacement",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Triplanar mapping",
  "how": "try-PLAY-ner MA-pihng",
  "joke": "Wrap this rock three ways.",
  "meaning": "Project textures along three axes and blend by surface orientation.",
  "key": "triplanar-mapping",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Layered materials",
  "how": "LAY-erd muh-TIH-ree-uhlz",
  "joke": "The table has a skincare routine.",
  "meaning": "Stack surface models such as varnish over wood.",
  "key": "layered-materials",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Material blending",
  "how": "muh-TIH-ree-uhl BLEHN-dihng",
  "joke": "Mud meets marble.",
  "meaning": "Mix materials using a mask or rule.",
  "key": "material-blending",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Vertex color blending",
  "how": "VER-tehks KUH-ler BLEHN-dihng",
  "joke": "The floor has highlighter privileges.",
  "meaning": "Paint mesh vertices to control where materials mix.",
  "key": "vertex-color-blending",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Height-based blending",
  "how": "HYT BAYST BLEHN-dihng",
  "joke": "Snow understands grout.",
  "meaning": "Use height maps to let one material settle into another’s gaps.",
  "key": "height-based-blending",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Clear coat",
  "how": "KLIHR KOHT",
  "joke": "Car commercial mode.",
  "meaning": "Add a glossy transparent layer over a base material.",
  "key": "clear-coat",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Anisotropy",
  "how": "a-nuh-SAH-truh-pee",
  "joke": "The saucepan has a grain.",
  "meaning": "Stretch highlights along a preferred direction, as on brushed metal.",
  "key": "anisotropy",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Sheen",
  "how": "SHEEN",
  "joke": "Velvet enters the chat.",
  "meaning": "Add soft grazing highlights to fabrics and other fuzzy surfaces.",
  "key": "sheen",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Thin-film iridescence",
  "how": "THIHN FIHLM ih-rih-DEH-suhns",
  "joke": "Premium puddle skin.",
  "meaning": "Simulate shifting interference colors from thin layers like soap films.",
  "key": "thin-film-iridescence",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Screen-space subsurface scattering",
  "how": "SKREEN SPAYS SUHB-ser-fuhs SKA-ter-ihng",
  "joke": "Wax museum insurance.",
  "meaning": "Blur lighting across similar nearby pixels to imitate light traveling under skin.",
  "key": "screen-space-subsurface-scattering",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Translucency",
  "how": "tran-SLOO-suhn-see",
  "joke": "Bathroom glass doing its job.",
  "meaning": "Let light pass through diffusely without a clear view through the object.",
  "key": "translucency",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Two-sided foliage shading",
  "how": "TOO SY-dihd FOH-lihj SHAY-dihng",
  "joke": "Trees have backs now.",
  "meaning": "Shade both faces of thin leaves and account for light passing through.",
  "key": "two-sided-foliage-shading",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Transmission",
  "how": "tran-SMIH-shuhn",
  "joke": "Window transparency with a physics degree.",
  "meaning": "Model the fraction of light passing through a material.",
  "key": "transmission",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Multi-scatter energy compensation",
  "how": "MUHL-tee SKA-ter EH-ner-jee kahm-puhn-SAY-shuhn",
  "joke": "Refund issued to rough metal.",
  "meaning": "Return light lost by simplified models of repeated microfacet reflections.",
  "key": "multi-scatter-energy-compensation",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "GGX microfacet BRDF",
  "how": "JEE JEE EHKS my-kroh-FA-suht BEE AHR DEE EHF",
  "joke": "A million mirrors form a spoon.",
  "meaning": "A microfacet BRDF models tiny mirrors. GGX describes how their slopes vary.",
  "key": "ggx-microfacet-brdf",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Detail textures",
  "how": "dih-TAYL TEHKS-cherz",
  "joke": "Zoom in. There’s more dirt.",
  "meaning": "Overlay small-scale texture to hold up in close shots.",
  "key": "detail-textures",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Texture atlases",
  "how": "TEHKS-cher at-LAY-sihz",
  "joke": "Roommates sharing one GPU bill.",
  "meaning": "Pack multiple images into a single texture.",
  "key": "texture-atlases",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Trim sheets",
  "how": "TRIHM SHEETS",
  "joke": "One plank built this palace.",
  "meaning": "Reuse strips of texture along edges, borders and architectural details.",
  "key": "trim-sheets",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Tileable textures",
  "how": "TY-luh-buhl TEHKS-cherz",
  "joke": "Infinite bathroom floor.",
  "meaning": "Match opposite edges so a texture can repeat seamlessly.",
  "key": "tileable-textures",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Texture bombing",
  "how": "TEHKS-cher BAH-mihng",
  "joke": "That same pebble is following me.",
  "meaning": "Randomly place or rotate patches to hide obvious tiling.",
  "key": "texture-bombing",
  "topic": "Materials & Surfaces",
  "aka": "Anti-tiling"
 },
 {
  "cat": "Modeling",
  "word": "Stochastic texturing",
  "how": "stuh-KA-stihk TEHKS-cher-ihng",
  "joke": "The lawn shuffled its playlist.",
  "meaning": "Randomize and blend texture samples to break repeating patterns.",
  "key": "stochastic-texturing",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Decals",
  "how": "DEE-kalz",
  "joke": "Vandalism with an undo button.",
  "meaning": "Project extra markings such as stickers onto existing surfaces.",
  "key": "decals",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Deferred decals",
  "how": "dih-FERD DEE-kalz",
  "joke": "The graffiti gets proper lighting.",
  "meaning": "Modify stored material buffers before deferred lighting.",
  "key": "deferred-decals",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Mesh decals",
  "how": "MEHSH DEE-kalz",
  "joke": "A tattoo for a pipe.",
  "meaning": "Use fitted geometry to place surface markings around curves.",
  "key": "mesh-decals",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Edge wear",
  "how": "EHJ WEHR",
  "joke": "Apparently every crate survived a divorce.",
  "meaning": "Reveal worn material beneath exposed corners and edges.",
  "key": "edge-wear",
  "topic": "Materials & Surfaces",
  "aka": "Wear & tear"
 },
 {
  "cat": "Modeling",
  "word": "Weathering",
  "how": "WEH-ther-ihng",
  "joke": "Leave it outside for one shader.",
  "meaning": "Layer fading, stains and erosion from exposure.",
  "key": "weathering",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Grime and dirt masks",
  "how": "GRYM uhnd DERT MASKS",
  "joke": "Filth with boundaries.",
  "meaning": "Use masks to decide where dirt appears.",
  "key": "grime-and-dirt-masks",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Curvature maps",
  "how": "KER-vuh-cher MAPS",
  "joke": "A treasure map for dust.",
  "meaning": "Encode ridges and recesses to guide wear and dirt.",
  "key": "curvature-maps",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Wetness and rain puddles",
  "how": "WEHT-nuhs uhnd RAYN PUH-duhlz",
  "joke": "It rained once. Everything is cinema.",
  "meaning": "Darken damp material and place reflective water in low spots.",
  "key": "wetness-and-rain-puddles",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Snow accumulation",
  "how": "SNOH uhk-yoom-yuh-LAY-shuhn",
  "joke": "The mountain has powdered sugar.",
  "meaning": "Build snow coverage from slope, exposure and depth.",
  "key": "snow-accumulation",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Moss and age layers",
  "how": "MAWS uhnd AYJ LAY-erz",
  "joke": "The castle missed a cleaning.",
  "meaning": "Layer organic growth and aging using moisture and exposure masks.",
  "key": "moss-and-age-layers",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Procedural materials",
  "how": "pruh-SEE-jer-uhl muh-TIH-ree-uhlz",
  "joke": "A recipe for concrete.",
  "meaning": "Generate surface patterns from rules and noise.",
  "key": "procedural-materials",
  "topic": "Materials & Surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Level of detail",
  "how": "LEH-vuhl uhv dih-TAYL",
  "joke": "The distant cow has six triangles.",
  "meaning": "LOD swaps complexity as screen size changes.",
  "key": "level-of-detail",
  "topic": "Geometry & Detail",
  "aka": "LOD"
 },
 {
  "cat": "Modeling",
  "word": "HLOD",
  "how": "AYCH EHL OH DEE",
  "joke": "A whole suburb becomes one object.",
  "meaning": "Hierarchical level of detail merges distant groups into simpler stand-ins.",
  "key": "hlod",
  "topic": "Geometry & Detail",
  "aka": "Hierarchical LOD"
 },
 {
  "cat": "Modeling",
  "word": "Virtual geometry",
  "how": "VER-choo-uhl jee-AH-muh-tree",
  "joke": "Send only the visible gravel.",
  "meaning": "Stream fine clusters of triangles as needed, as in Nanite.",
  "key": "virtual-geometry",
  "topic": "Geometry & Detail",
  "aka": "Nanite-style geometry"
 },
 {
  "cat": "Modeling",
  "word": "Meshlets and cluster culling",
  "how": "MEHSH-luhts uhnd KLUH-ster KUH-lihng",
  "joke": "Half the statue stayed home.",
  "meaning": "Group triangles into small meshlets and skip invisible clusters.",
  "key": "meshlets-and-cluster-culling",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "GPU-driven rendering",
  "how": "JEE PEE YOO DRIH-vuhn REHN-der-ihng",
  "joke": "The CPU is on lunch.",
  "meaning": "Let the graphics processor select and prepare drawing work.",
  "key": "gpu-driven-rendering",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Indirect draw",
  "how": "ihn-der-EHKT DRAW",
  "joke": "The draw call left a note.",
  "meaning": "Read draw parameters from a buffer, often written by the GPU.",
  "key": "indirect-draw",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Instancing",
  "how": "IHN-stuhn-sihng",
  "joke": "One tree, nine thousand aliases.",
  "meaning": "Draw many copies of a shared mesh with different transforms.",
  "key": "instancing",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Hierarchical instanced meshes",
  "how": "hy-RAHR-kuh-kuhl IHN-stuhnst MEH-shihz",
  "joke": "A family tree of trees.",
  "meaning": "Organize copies into spatial groups for efficient visibility tests.",
  "key": "hierarchical-instanced-meshes",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Impostors",
  "how": "ihm-PAW-sterz",
  "joke": "That knight is a postcard.",
  "meaning": "Replace complex geometry with a rendered stand-in at a distance.",
  "key": "impostors",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Octahedral impostors",
  "how": "ahk-tuh-HEE-druhl ihm-PAW-sterz",
  "joke": "A cardboard tree with angles.",
  "meaning": "Choose baked views using an octahedral mapping of viewing directions.",
  "key": "octahedral-impostors",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Billboards",
  "how": "BIHL-bawrdz",
  "joke": "The shrub is watching you.",
  "meaning": "Rotate a flat image to face the camera.",
  "key": "billboards",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Mesh simplification",
  "how": "MEHSH sihm-pluh-fih-KAY-shuhn",
  "joke": "The statue went on a budget.",
  "meaning": "Cut triangle count while preserving the important shapes.",
  "key": "mesh-simplification",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Weighted normals",
  "how": "WAY-tihd NAWR-muhlz",
  "joke": "The fridge stopped looking inflatable.",
  "meaning": "Favor larger faces when averaging normals for flatter-looking panels.",
  "key": "weighted-normals",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Smoothing groups",
  "how": "SMOO-thihng GROOPS",
  "joke": "The cube has firm opinions about corners.",
  "meaning": "Specify where adjacent faces share smooth shading.",
  "key": "smoothing-groups",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Silhouette detail",
  "how": "sih-luh-WEHT dih-TAYL",
  "joke": "The dragon kept its horns.",
  "meaning": "Spend geometry on the outline the player can see.",
  "key": "silhouette-detail",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Kitbashing",
  "how": "KIHT-ba-shihng",
  "joke": "Three kettles become a spaceship.",
  "meaning": "Combine existing model parts into a new object.",
  "key": "kitbashing",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Frustum culling",
  "how": "FRUH-stuhm KUH-lihng",
  "joke": "No tickets outside the cone.",
  "meaning": "Skip objects outside the camera’s viewing volume.",
  "key": "frustum-culling",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Occlusion culling",
  "how": "uh-KLOO-zhuhn KUH-lihng",
  "joke": "That wall saved twelve frames.",
  "meaning": "Skip objects hidden behind nearer geometry.",
  "key": "occlusion-culling",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Hi-z occlusion",
  "how": "HY ZEE uh-KLOO-zhuhn",
  "joke": "Ask the tiny depth map first.",
  "meaning": "Test visibility against multiple resolutions of scene depth.",
  "key": "hi-z-occlusion",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Distance culling",
  "how": "DIH-stuhns KUH-lihng",
  "joke": "The mailbox has a render curfew.",
  "meaning": "Stop drawing objects beyond a chosen range.",
  "key": "distance-culling",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Streaming",
  "how": "STREE-mihng",
  "joke": "The next room is arriving by mail.",
  "meaning": "Load and unload assets while play continues.",
  "key": "streaming",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Virtual texturing",
  "how": "VER-choo-uhl TEHKS-cher-ihng",
  "joke": "Rent pixels by the block.",
  "meaning": "Fetch small pages of a large texture on demand.",
  "key": "virtual-texturing",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Runtime virtual texturing",
  "how": "RUHN-tym VER-choo-uhl TEHKS-cher-ihng",
  "joke": "The terrain takes notes.",
  "meaning": "Build texture pages from the scene during play to share surface detail.",
  "key": "runtime-virtual-texturing",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Mipmapping",
  "how": "MIHP-ma-pihng",
  "joke": "Tiny bricks for tiny houses.",
  "meaning": "Precompute smaller texture versions to reduce distant shimmer.",
  "key": "mipmapping",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Modeling",
  "word": "Texture streaming",
  "how": "TEHKS-cher STREE-mihng",
  "joke": "The shirt arrives in installments.",
  "meaning": "Load texture resolutions as needed to fit memory.",
  "key": "texture-streaming",
  "topic": "Geometry & Detail"
 },
 {
  "cat": "Worlds",
  "word": "Physical sky atmosphere",
  "how": "FIH-zih-kuhl SKY AT-muhs-fihr",
  "joke": "The sky got a science budget.",
  "meaning": "Model how light interacts with atmospheric layers.",
  "key": "physical-sky-atmosphere",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "Rayleigh scattering",
  "how": "RAY-lee SKA-ter-ihng",
  "joke": "Blue won the coin toss.",
  "meaning": "Tiny molecules scatter shorter wavelengths more, helping make the sky blue.",
  "key": "rayleigh-scattering",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "Mie scattering",
  "how": "MEE SKA-ter-ihng",
  "joke": "The air needs a wipe.",
  "meaning": "Larger particles scatter light, often producing haze around the sun.",
  "key": "mie-scattering",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "Height fog",
  "how": "HYT FAHG",
  "joke": "The basement has its own weather.",
  "meaning": "Change fog density with altitude.",
  "key": "height-fog",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "Exponential height fog",
  "how": "ehk-spoh-NEHN-shuhl HYT FAHG",
  "joke": "The valley ordered extra soup.",
  "meaning": "Vary fog density exponentially with height.",
  "key": "exponential-height-fog",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "Volumetric fog",
  "how": "vahl-yuh-MEH-trihk FAHG",
  "joke": "The flashlight has a body.",
  "meaning": "Scatter light inside a three-dimensional fog volume.",
  "key": "volumetric-fog",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "Froxel fog",
  "how": "FRAHK-suhl FAHG",
  "joke": "Fog cubed.",
  "meaning": "Divide camera space into 3D cells called froxels for fog calculations.",
  "key": "froxel-fog",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "God rays",
  "how": "GAHD RAYZ",
  "joke": "The tutorial item is downstairs.",
  "meaning": "Make beams visible where light passes through gaps into haze.",
  "key": "god-rays",
  "topic": "Atmosphere & Sky",
  "aka": "Light shafts"
 },
 {
  "cat": "Worlds",
  "word": "Crepuscular rays",
  "how": "krih-PUHSK-yuh-ler RAYZ",
  "joke": "God rays in formal wear.",
  "meaning": "Atmospheric light beams separated by shadows from clouds or terrain.",
  "key": "crepuscular-rays",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "Volumetric clouds",
  "how": "vahl-yuh-MEH-trihk KLOWDZ",
  "joke": "The cotton candy has an interior.",
  "meaning": "Render clouds as lit volumes of varying density.",
  "key": "volumetric-clouds",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "Sky dome",
  "how": "SKY DOHM",
  "joke": "The world lives in a salad bowl.",
  "meaning": "Wrap the scene in a sky-covered hemisphere.",
  "key": "sky-dome",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "Night sky and star field",
  "how": "NYT SKY uhnd STAHR FEELD",
  "joke": "Tiny lights with excellent draw distance.",
  "meaning": "Place distant stars against a dark sky background.",
  "key": "night-sky-and-star-field",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "Moonlight",
  "how": "MOON-lyt",
  "joke": "The sun working a second shift.",
  "meaning": "Simulate directional light reflected from the moon.",
  "key": "moonlight",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "Weather system",
  "how": "WEH-ther SIH-stuhm",
  "joke": "It starts raining during every cutscene.",
  "meaning": "Coordinate changing clouds, precipitation, lighting and wind.",
  "key": "weather-system",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "Rain and snow particles",
  "how": "RAYN uhnd SNOH PAHR-tuh-kuhlz",
  "joke": "This storm follows one man.",
  "meaning": "Animate many small drops or flakes near the viewer.",
  "key": "rain-and-snow-particles",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "Wind system",
  "how": "WYND SIH-stuhm",
  "joke": "The flags finally agree.",
  "meaning": "Share gust direction and strength across vegetation, fabric and particles.",
  "key": "wind-system",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "Dust and haze",
  "how": "DUHST uhnd HAYZ",
  "joke": "The boss arena needs vacuuming.",
  "meaning": "Scatter light through airborne particles to soften distant contrast.",
  "key": "dust-and-haze",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "Heat shimmer",
  "how": "HEET SHIH-mer",
  "joke": "The road is melting in HD.",
  "meaning": "Distort the background with shifting air near hot surfaces.",
  "key": "heat-shimmer",
  "topic": "Atmosphere & Sky"
 },
 {
  "cat": "Worlds",
  "word": "FFT ocean",
  "how": "EHF EHF TEE OH-shuhn",
  "joke": "The sea has a math exam.",
  "meaning": "Use a fast Fourier transform to combine many wave frequencies into an ocean.",
  "key": "fft-ocean",
  "topic": "Water"
 },
 {
  "cat": "Worlds",
  "word": "Gerstner waves",
  "how": "GERST-ner WAYVZ",
  "joke": "The ocean learned choreography.",
  "meaning": "Move water points in orbital paths to build sharp wave crests.",
  "key": "gerstner-waves",
  "topic": "Water"
 },
 {
  "cat": "Worlds",
  "word": "Water caustics",
  "how": "WAW-ter KAW-stihks",
  "joke": "The pool floor is doing calligraphy.",
  "meaning": "Show moving patterns where water focuses light.",
  "key": "water-caustics",
  "topic": "Water"
 },
 {
  "cat": "Worlds",
  "word": "Underwater fog",
  "how": "UHN-der-waw-ter FAHG",
  "joke": "The fish have a shorter draw distance.",
  "meaning": "Reduce underwater visibility and tint distant objects.",
  "key": "underwater-fog",
  "topic": "Water"
 },
 {
  "cat": "Worlds",
  "word": "Refraction",
  "how": "rih-FRAK-shuhn",
  "joke": "My straw is broken again.",
  "meaning": "Bend light at the boundary between different media.",
  "key": "refraction",
  "topic": "Water"
 },
 {
  "cat": "Worlds",
  "word": "Foam",
  "how": "FOHM",
  "joke": "The ocean made a cappuccino.",
  "meaning": "Add bubbles where waves break or water hits objects.",
  "key": "foam",
  "topic": "Water"
 },
 {
  "cat": "Worlds",
  "word": "Shoreline waves",
  "how": "SHAWR-lyn WAYVZ",
  "joke": "Water keeps trying to leave.",
  "meaning": "Shape waves as depth decreases near land.",
  "key": "shoreline-waves",
  "topic": "Water"
 },
 {
  "cat": "Worlds",
  "word": "Flow maps",
  "how": "FLOH MAPS",
  "joke": "GPS for a river.",
  "meaning": "Store local flow directions in a texture to animate currents.",
  "key": "flow-maps",
  "topic": "Water"
 },
 {
  "cat": "Worlds",
  "word": "Depth-based water color",
  "how": "DEHPTH BAYST WAW-ter KUH-ler",
  "joke": "Blue means you dropped it forever.",
  "meaning": "Vary water tint with the thickness of water above the bottom.",
  "key": "depth-based-water-color",
  "topic": "Water"
 },
 {
  "cat": "Worlds",
  "word": "Water reflections",
  "how": "WAW-ter rih-FLEHK-shuhnz",
  "joke": "The sky fell in.",
  "meaning": "Reflect the surroundings on a surface distorted by waves.",
  "key": "water-reflections",
  "topic": "Water"
 },
 {
  "cat": "Worlds",
  "word": "Wet surfaces",
  "how": "WEHT SER-fuh-suhz",
  "joke": "Everyone looks freshly washed.",
  "meaning": "Change color and highlight response to mimic a film of water.",
  "key": "wet-surfaces",
  "topic": "Water"
 },
 {
  "cat": "Worlds",
  "word": "Ripples",
  "how": "RIH-puhlz",
  "joke": "One pebble, infinite consequences.",
  "meaning": "Spread small waves outward from a disturbance.",
  "key": "ripples",
  "topic": "Water"
 },
 {
  "cat": "Worlds",
  "word": "Foliage wind animation",
  "how": "FOH-lihj WYND a-nuh-MAY-shuhn",
  "joke": "The forest is waving back.",
  "meaning": "Move leaves and branches in response to wind.",
  "key": "foliage-wind-animation",
  "topic": "Foliage & Nature"
 },
 {
  "cat": "Worlds",
  "word": "Vertex wind",
  "how": "VER-tehks WYND",
  "joke": "The tree bends on company time.",
  "meaning": "Offset plant vertices in a shader to imitate gusts.",
  "key": "vertex-wind",
  "topic": "Foliage & Nature"
 },
 {
  "cat": "Worlds",
  "word": "Pivot painter",
  "how": "PIH-vuht PAYN-ter",
  "joke": "Every twig has a hinge.",
  "meaning": "Encode branch pivots and orientation in textures for hierarchical movement.",
  "key": "pivot-painter",
  "topic": "Foliage & Nature"
 },
 {
  "cat": "Worlds",
  "word": "Grass instancing",
  "how": "GRAS IHN-stuhn-sihng",
  "joke": "One blade secured a full-time job.",
  "meaning": "Reuse a few grass meshes across a field.",
  "key": "grass-instancing",
  "topic": "Foliage & Nature"
 },
 {
  "cat": "Worlds",
  "word": "Grass interaction",
  "how": "GRAS ihn-ter-AK-shuhn",
  "joke": "The lawn knows where you’ve been.",
  "meaning": "Bend vegetation near moving actors and recover afterward.",
  "key": "grass-interaction",
  "topic": "Foliage & Nature"
 },
 {
  "cat": "Worlds",
  "word": "Tree impostors",
  "how": "TREE ihm-PAW-sterz",
  "joke": "A cardboard forest on the horizon.",
  "meaning": "Swap distant trees for cheap rendered views.",
  "key": "tree-impostors",
  "topic": "Foliage & Nature"
 },
 {
  "cat": "Worlds",
  "word": "Foliage translucency",
  "how": "FOH-lihj tran-SLOO-suhn-see",
  "joke": "Leaves on a light box.",
  "meaning": "Let light pass through thin plant tissue.",
  "key": "foliage-translucency",
  "topic": "Foliage & Nature"
 },
 {
  "cat": "Worlds",
  "word": "Leaf backlighting",
  "how": "LEEF BA-kly-tihng",
  "joke": "The salad has a halo.",
  "meaning": "Brighten leaves when the light sits behind them.",
  "key": "leaf-backlighting",
  "topic": "Foliage & Nature"
 },
 {
  "cat": "Worlds",
  "word": "Alpha-to-coverage",
  "how": "AL-fuh TOO KUH-ver-uhj",
  "joke": "Less crunchy shrubbery.",
  "meaning": "Convert opacity into multisample coverage for softer cutout edges.",
  "key": "alpha-to-coverage",
  "topic": "Foliage & Nature"
 },
 {
  "cat": "Worlds",
  "word": "Dithered LOD transition",
  "how": "DIH-therd EHL OH DEE tran-ZIH-shuhn",
  "joke": "The bush dissolves politely.",
  "meaning": "Crossfade detail levels with a changing pattern of visible pixels.",
  "key": "dithered-lod-transition",
  "topic": "Foliage & Nature"
 },
 {
  "cat": "Worlds",
  "word": "Procedural scattering",
  "how": "pruh-SEE-jer-uhl SKA-ter-ihng",
  "joke": "Plant 40,000 ferns before lunch.",
  "meaning": "Distribute objects with rules for spacing, density and randomness.",
  "key": "procedural-scattering",
  "topic": "Foliage & Nature"
 },
 {
  "cat": "Worlds",
  "word": "Biome rules",
  "how": "BY-ohm ROOLZ",
  "joke": "No more alpine coconuts.",
  "meaning": "Choose species and materials from climate and terrain conditions.",
  "key": "biome-rules",
  "topic": "Foliage & Nature"
 },
 {
  "cat": "Worlds",
  "word": "Ground cover",
  "how": "GROWND KUH-ver",
  "joke": "The floor has accessories.",
  "meaning": "Fill bare ground with low plants, litter and small stones.",
  "key": "ground-cover",
  "topic": "Foliage & Nature"
 },
 {
  "cat": "Worlds",
  "word": "Rock and debris scattering",
  "how": "RAHK uhnd duh-BREE SKA-ter-ihng",
  "joke": "Artisanal gravel by the acre.",
  "meaning": "Vary the placement and size of loose stones and fragments.",
  "key": "rock-and-debris-scattering",
  "topic": "Foliage & Nature"
 },
 {
  "cat": "Worlds",
  "word": "Terrain blending",
  "how": "ter-AYN BLEHN-dihng",
  "joke": "The boulder finally moved in.",
  "meaning": "Match object bases to the ground’s color, normals or height.",
  "key": "terrain-blending",
  "topic": "Foliage & Nature"
 },
 {
  "cat": "Worlds",
  "word": "Landscape layers",
  "how": "LAND-skayp LAY-erz",
  "joke": "Undo just the swamp.",
  "meaning": "Separate terrain edits or materials into adjustable layers.",
  "key": "landscape-layers",
  "topic": "Foliage & Nature"
 },
 {
  "cat": "Cinematography",
  "word": "HDR rendering",
  "how": "AYCH DEE AHR REHN-der-ihng",
  "joke": "The sun survived export.",
  "meaning": "High dynamic range rendering retains brightness values beyond the display range for later processing.",
  "key": "hdr-rendering",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Tone mapping",
  "how": "TOHN MA-pihng",
  "joke": "Fit the sun inside a phone.",
  "meaning": "Compress scene brightness into tones a display can show.",
  "key": "tone-mapping",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "ACES",
  "how": "AY-sihz",
  "joke": "Everyone agreed on one orange.",
  "meaning": "The Academy Color Encoding System keeps color consistent across production and display workflows.",
  "key": "aces",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Filmic tone curve",
  "how": "FIHL-mihk TOHN KERV",
  "joke": "The highlights land softly.",
  "meaning": "Shape contrast with gentle transitions near black and white, like photographic film.",
  "key": "filmic-tone-curve",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "AgX",
  "how": "AG-eks",
  "joke": "Neon signs with a survival instinct.",
  "meaning": "A display transform that rolls bright saturated colors toward white.",
  "key": "agx",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Color grading",
  "how": "KUH-ler GRAY-dihng",
  "joke": "Mexico has entered the color palette.",
  "meaning": "Adjust color and contrast to establish a look.",
  "key": "color-grading",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "LUTs",
  "how": "LUHTS",
  "joke": "A spreadsheet made this movie sad.",
  "meaning": "Lookup tables remap input colors to preset output colors.",
  "key": "luts",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Auto-exposure",
  "how": "AW-toh ihk-SPOH-zher",
  "joke": "Leaving the cave simulator.",
  "meaning": "Adjust exposure over time as the viewer moves between dark and bright areas.",
  "key": "auto-exposure",
  "topic": "Post-Processing & Camera",
  "aka": "Eye adaptation"
 },
 {
  "cat": "Cinematography",
  "word": "EV100 exposure",
  "how": "EE VEE WUHN HUHN-druhd ihk-SPOH-zher",
  "joke": "The sun has a difficulty setting.",
  "meaning": "Express photographic exposure as an exposure value normalized to ISO 100.",
  "key": "ev100-exposure",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Local exposure",
  "how": "LOH-kuhl ihk-SPOH-zher",
  "joke": "The window and the sofa both get screen time.",
  "meaning": "Balance bright and dark areas separately to reveal local detail.",
  "key": "local-exposure",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Bloom",
  "how": "BLOOM",
  "joke": "Every streetlamp is a minor deity.",
  "meaning": "Spread bright pixels into a soft glow around highlights.",
  "key": "bloom",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Lens flare",
  "how": "LEHNZ FLEHR",
  "joke": "The camera saw a shiny thing.",
  "meaning": "Simulate internal reflections and scattering in a lens.",
  "key": "lens-flare",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Anamorphic flare",
  "how": "a-nuh-MAWR-fihk FLEHR",
  "joke": "One blue line and suddenly we’re in space.",
  "meaning": "Stretch bright flare streaks horizontally like certain widescreen optics.",
  "key": "anamorphic-flare",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Bokeh",
  "how": "BOH-kuh",
  "joke": "Christmas lights become pancakes.",
  "meaning": "The character of out-of-focus blur, especially the shape of bright points.",
  "key": "bokeh",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Motion blur",
  "how": "MOH-shuhn BLER",
  "joke": "The screenshot has somewhere to be.",
  "meaning": "Integrate movement over the shutter interval to show streaked motion.",
  "key": "motion-blur",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Per-object motion blur",
  "how": "PER AHB-jehkt MOH-shuhn BLER",
  "joke": "Only the pigeon is late.",
  "meaning": "Blur moving objects according to their own motion relative to the camera.",
  "key": "per-object-motion-blur",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Vignette",
  "how": "vihn-YEHT",
  "joke": "The corners are going to bed.",
  "meaning": "Darken the frame edges to draw attention inward.",
  "key": "vignette",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Film grain",
  "how": "FIHLM GRAYN",
  "joke": "Paid extra to get the noise back.",
  "meaning": "Add fine random texture resembling photographic film.",
  "key": "film-grain",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Lens distortion",
  "how": "LEHNZ dih-STAWR-shuhn",
  "joke": "The hallway had a growth spurt.",
  "meaning": "Curve straight lines to imitate the geometry of a real lens.",
  "key": "lens-distortion",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Sharpening",
  "how": "SHAHR-puh-nihng",
  "joke": "We can count the pores now.",
  "meaning": "Boost local contrast near edges to make detail appear clearer.",
  "key": "sharpening",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Aperture, shutter and ISO",
  "how": "A-per-cher SHUH-ter uhnd EYE EHS OH",
  "joke": "Three ways to ruin a wedding.",
  "meaning": "A physical camera models lens opening, exposure time and sensitivity to control light, blur and focus.",
  "key": "aperture-shutter-and-iso",
  "topic": "Post-Processing & Camera",
  "aka": "Physical camera"
 },
 {
  "cat": "Cinematography",
  "word": "Cine camera",
  "how": "SIH-nee KA-mer-uh",
  "joke": "Director’s chair sold separately.",
  "meaning": "Simulate cinema optics with settings for filmback, lens and focus.",
  "key": "cine-camera",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Focal length and sensor size",
  "how": "FOH-kuhl LEHNGKTH uhnd SEHN-ser SYZ",
  "joke": "How much forehead is this shot about?",
  "meaning": "Together these determine how much of the scene fits in the frame.",
  "key": "focal-length-and-sensor-size",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "Camera shake",
  "how": "KA-mer-uh SHAYK",
  "joke": "The tripod saw a spider.",
  "meaning": "Add small camera movements to suggest handheld filming or a sudden impact.",
  "key": "camera-shake",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Cinematography",
  "word": "White balance",
  "how": "WYT BA-luhns",
  "joke": "The snow stopped being orange.",
  "meaning": "Neutralize a color cast by setting a reference for white.",
  "key": "white-balance",
  "topic": "Post-Processing & Camera"
 },
 {
  "cat": "Graphics",
  "word": "TSR",
  "how": "TEE EHS AHR",
  "joke": "The last frame did half the homework.",
  "meaning": "Temporal super resolution combines samples across frames to reconstruct a higher-resolution image.",
  "key": "tsr",
  "topic": "Anti-Aliasing & Upscaling",
  "aka": "Temporal super resolution"
 },
 {
  "cat": "Graphics",
  "word": "DLSS",
  "how": "DEE EHL EHS EHS",
  "joke": "Enhance, but with a power bill.",
  "meaning": "NVIDIA Deep Learning Super Sampling uses learned reconstruction to produce higher-resolution frames.",
  "key": "dlss",
  "topic": "Anti-Aliasing & Upscaling"
 },
 {
  "cat": "Graphics",
  "word": "FSR",
  "how": "EHF EHS AHR",
  "joke": "A small image with big plans.",
  "meaning": "AMD FidelityFX Super Resolution provides techniques for upscaling games from a lower resolution.",
  "key": "fsr",
  "topic": "Anti-Aliasing & Upscaling"
 },
 {
  "cat": "Graphics",
  "word": "XeSS",
  "how": "EHKS EE EHS EHS",
  "joke": "The pixels called in reinforcements.",
  "meaning": "Intel Xe Super Sampling reconstructs higher-resolution output using machine learning.",
  "key": "xess",
  "topic": "Anti-Aliasing & Upscaling"
 },
 {
  "cat": "Graphics",
  "word": "MSAA",
  "how": "EHM EHS AY AY",
  "joke": "The triangle got a manicure.",
  "meaning": "Multisample anti-aliasing takes multiple coverage samples at polygon edges.",
  "key": "msaa",
  "topic": "Anti-Aliasing & Upscaling"
 },
 {
  "cat": "Graphics",
  "word": "FXAA",
  "how": "EHF EHKS AY AY",
  "joke": "Sandpaper for stairs.",
  "meaning": "Fast approximate anti-aliasing smooths likely edges in a finished image.",
  "key": "fxaa",
  "topic": "Anti-Aliasing & Upscaling"
 },
 {
  "cat": "Graphics",
  "word": "SMAA",
  "how": "EHS EHM AY AY",
  "joke": "A detective for jagged lines.",
  "meaning": "Subpixel morphological anti-aliasing recognizes edge patterns and blends across them.",
  "key": "smaa",
  "topic": "Anti-Aliasing & Upscaling"
 },
 {
  "cat": "Graphics",
  "word": "Temporal reprojection",
  "how": "TEHM-per-uhl ree-pruh-JEHK-shuhn",
  "joke": "Where were you last frame?",
  "meaning": "Use motion and depth to find where current pixels were in a previous frame.",
  "key": "temporal-reprojection",
  "topic": "Anti-Aliasing & Upscaling"
 },
 {
  "cat": "Graphics",
  "word": "Jitter",
  "how": "JIH-ter",
  "joke": "The camera had one espresso.",
  "meaning": "Offset the sampling position slightly each frame to gather more detail over time.",
  "key": "jitter",
  "topic": "Anti-Aliasing & Upscaling"
 },
 {
  "cat": "Graphics",
  "word": "Motion vectors",
  "how": "MOH-shuhn VEHK-terz",
  "joke": "Every pixel leaves directions.",
  "meaning": "Encode which way image points move between frames and how far.",
  "key": "motion-vectors",
  "topic": "Anti-Aliasing & Upscaling"
 },
 {
  "cat": "Graphics",
  "word": "Dynamic resolution",
  "how": "dy-NA-mihk reh-zuh-LOO-shuhn",
  "joke": "The explosion borrowed your pixels.",
  "meaning": "Adjust render resolution during play to meet a frame-time target.",
  "key": "dynamic-resolution",
  "topic": "Anti-Aliasing & Upscaling"
 },
 {
  "cat": "Graphics",
  "word": "Frame generation",
  "how": "FRAYM jeh-ner-AY-shuhn",
  "joke": "More frames, same missed parry.",
  "meaning": "Synthesize extra displayed frames between rendered ones. Input still runs on its own schedule.",
  "key": "frame-generation",
  "topic": "Anti-Aliasing & Upscaling"
 },
 {
  "cat": "Animation",
  "word": "Skeletal animation",
  "how": "SKEH-luh-tuhl a-nuh-MAY-shuhn",
  "joke": "The skeleton got a job.",
  "meaning": "Deform a character mesh by moving a hierarchy of bones.",
  "key": "skeletal-animation",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Control rig",
  "how": "kuhn-TROHL RIHG",
  "joke": "Puppetry with dropdowns.",
  "meaning": "Give animators handles and constraints for posing a skeleton.",
  "key": "control-rig",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Full-body IK",
  "how": "FUL BAH-dee EYE KAY",
  "joke": "The whole body helps pick up a coin.",
  "meaning": "Solve multiple limb targets together while adjusting the torso and pelvis.",
  "key": "full-body-ik",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Foot IK",
  "how": "FUT EYE KAY",
  "joke": "The boots discovered stairs.",
  "meaning": "Adjust foot placement to match uneven ground and steps.",
  "key": "foot-ik",
  "topic": "Animation & Characters",
  "aka": "Foot placement"
 },
 {
  "cat": "Animation",
  "word": "Motion matching",
  "how": "MOH-shuhn MA-chihng",
  "joke": "Auditioning 40,000 left turns.",
  "meaning": "Search recorded poses for the best continuation of current motion and desired trajectory.",
  "key": "motion-matching",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Animation blending",
  "how": "a-nuh-MAY-shuhn BLEHN-dihng",
  "joke": "Jogging negotiates with sprinting.",
  "meaning": "Mix poses from several animations to transition smoothly.",
  "key": "animation-blending",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Blend spaces",
  "how": "BLEHND SPAY-suhz",
  "joke": "Somewhere between walk and panic.",
  "meaning": "Blend motion clips by inputs such as speed and direction.",
  "key": "blend-spaces",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "State machines",
  "how": "STAYT muh-SHEENZ",
  "joke": "Currently stuck in emotionally idle.",
  "meaning": "Define animation states and rules for moving between them.",
  "key": "state-machines",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Root motion",
  "how": "ROOT MOH-shuhn",
  "joke": "The feet are in charge.",
  "meaning": "Drive character travel from the movement stored in an animation clip.",
  "key": "root-motion",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Motion warping",
  "how": "MOH-shuhn WAWR-pihng",
  "joke": "Move the punch two inches left.",
  "meaning": "Adjust a recorded movement so it reaches a specific target in the world.",
  "key": "motion-warping",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Procedural animation",
  "how": "pruh-SEE-jer-uhl a-nuh-MAY-shuhn",
  "joke": "The spider is improvising.",
  "meaning": "Generate movement from rules or live inputs during play.",
  "key": "procedural-animation",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Additive animation",
  "how": "A-duh-tihv a-nuh-MAY-shuhn",
  "joke": "Walk and chew gum unlocked.",
  "meaning": "Layer a pose difference over another animation, like breathing while running.",
  "key": "additive-animation",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Ragdoll",
  "how": "RAG-dahl",
  "joke": "The stairs finish the performance.",
  "meaning": "Let physics take over a jointed skeleton.",
  "key": "ragdoll",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Physical animation",
  "how": "FIH-zih-kuhl a-nuh-MAY-shuhn",
  "joke": "The punch interrupted his dance.",
  "meaning": "Drive simulated bodies toward animated poses while allowing impacts to move them.",
  "key": "physical-animation",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Cloth simulation",
  "how": "KLAWTH sihm-yuh-LAY-shuhn",
  "joke": "The cape has union rules.",
  "meaning": "Simulate how fabric bends, stretches and collides.",
  "key": "cloth-simulation",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Hair grooming",
  "how": "HEHR GROO-mihng",
  "joke": "Three hours in the character barber.",
  "meaning": "A groom defines how hair is distributed, shaped and styled.",
  "key": "hair-grooming",
  "topic": "Animation & Characters",
  "aka": "Groom"
 },
 {
  "cat": "Animation",
  "word": "Strand hair",
  "how": "STRAND HEHR",
  "joke": "Each hair gets a speaking part.",
  "meaning": "Represent hair as individual curves or fibers instead of textured strips.",
  "key": "strand-hair",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Facial animation",
  "how": "FAY-shuhl a-nuh-MAY-shuhn",
  "joke": "The eyebrow got top billing.",
  "meaning": "Move facial features to express emotion or speech.",
  "key": "facial-animation",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Blend shapes",
  "how": "BLEHND SHAYPS",
  "joke": "Slide from neutral to tax audit.",
  "meaning": "Blend shapes, also called morph targets, interpolate between mesh shapes for expressions.",
  "key": "blend-shapes",
  "topic": "Animation & Characters",
  "aka": "Morph targets"
 },
 {
  "cat": "Animation",
  "word": "Eye shading",
  "how": "EYE SHAY-dihng",
  "joke": "We have achieved eye contact.",
  "meaning": "Model the iris, clear cornea and moist highlights to give eyes depth.",
  "key": "eye-shading",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Skin shading",
  "how": "SKIHN SHAY-dihng",
  "joke": "Finally, the correct amount of sweaty.",
  "meaning": "Reproduce skin’s soft internal light scattering and oily surface reflections.",
  "key": "skin-shading",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Animation",
  "word": "Retargeting",
  "how": "ree-TAHR-guh-tihng",
  "joke": "The ogre learned ballet.",
  "meaning": "Adapt motion from one skeleton to another.",
  "key": "retargeting",
  "topic": "Animation & Characters"
 },
 {
  "cat": "Games",
  "word": "Particle systems",
  "how": "PAHR-tuh-kuhl SIH-stuhmz",
  "joke": "A thousand tiny unpaid actors.",
  "meaning": "Emit and update many small elements to create effects such as sparks.",
  "key": "particle-systems",
  "topic": "VFX & Physics"
 },
 {
  "cat": "Games",
  "word": "GPU particles",
  "how": "JEE PEE YOO PAHR-tuh-kuhlz",
  "joke": "Confetti at industrial scale.",
  "meaning": "Simulate particles on the graphics processor for high counts.",
  "key": "gpu-particles",
  "topic": "VFX & Physics"
 },
 {
  "cat": "Games",
  "word": "Niagara-style VFX",
  "how": "ny-A-gruh STYL VEE EHF EHKS",
  "joke": "The wizard opened a node editor.",
  "meaning": "Combine programmable emitters, simulation modules and renderers into layered effects.",
  "key": "niagara-style-vfx",
  "topic": "VFX & Physics"
 },
 {
  "cat": "Games",
  "word": "Flipbook textures",
  "how": "FLIHP-buk TEHKS-cherz",
  "joke": "The explosion is a picture book.",
  "meaning": "Play a sequence of frames packed into one texture to animate an effect.",
  "key": "flipbook-textures",
  "topic": "VFX & Physics"
 },
 {
  "cat": "Games",
  "word": "Soft particles",
  "how": "SAHFT PAHR-tuh-kuhlz",
  "joke": "Smoke politely meets the floor.",
  "meaning": "Fade particles near solid geometry to hide harsh intersections.",
  "key": "soft-particles",
  "topic": "VFX & Physics"
 },
 {
  "cat": "Games",
  "word": "Fluid simulation",
  "how": "FLOO-uhd sihm-yuh-LAY-shuhn",
  "joke": "The soup is solving equations.",
  "meaning": "Model the movement of gases or liquids over time.",
  "key": "fluid-simulation",
  "topic": "VFX & Physics"
 },
 {
  "cat": "Games",
  "word": "Smoke and fire simulation",
  "how": "SMOHK uhnd FY-er sihm-yuh-LAY-shuhn",
  "joke": "The kitchen is now a benchmark.",
  "meaning": "Evolve heat, density and velocity to animate flames and rising smoke.",
  "key": "smoke-and-fire-simulation",
  "topic": "VFX & Physics"
 },
 {
  "cat": "Games",
  "word": "Destruction",
  "how": "dih-STRUHK-shuhn",
  "joke": "The door was optional.",
  "meaning": "Let impacts break or deform objects during play.",
  "key": "destruction",
  "topic": "VFX & Physics"
 },
 {
  "cat": "Games",
  "word": "Fracture",
  "how": "FRAK-cher",
  "joke": "The vase has a contingency plan.",
  "meaning": "Split geometry into pieces that can separate under force.",
  "key": "fracture",
  "topic": "VFX & Physics"
 },
 {
  "cat": "Games",
  "word": "Rigid body physics",
  "how": "RIH-juhd BAH-dee FIH-zihks",
  "joke": "The crate has a PhD in falling.",
  "meaning": "Simulate motion and collisions of objects that keep their shape.",
  "key": "rigid-body-physics",
  "topic": "VFX & Physics"
 },
 {
  "cat": "Games",
  "word": "Vehicle physics",
  "how": "VEE-hih-kuhl FIH-zihks",
  "joke": "The shopping cart got torque.",
  "meaning": "Model engine forces, tire grip and suspension to control driving.",
  "key": "vehicle-physics",
  "topic": "VFX & Physics"
 },
 {
  "cat": "Games",
  "word": "Soft body",
  "how": "SAHFT BAH-dee",
  "joke": "The jelly boss has arrived.",
  "meaning": "Simulate objects that bend, stretch or squish when forces act on them.",
  "key": "soft-body",
  "topic": "VFX & Physics"
 },
 {
  "cat": "Games",
  "word": "Debris",
  "how": "duh-BREE",
  "joke": "The barrel became seventeen smaller problems.",
  "meaning": "Scatter leftover fragments from a collision or break.",
  "key": "debris",
  "topic": "VFX & Physics"
 },
 {
  "cat": "Games",
  "word": "Impact effects",
  "how": "ihm-PAKT ih-FEHKTS",
  "joke": "The wall acknowledged my punch.",
  "meaning": "Combine sparks, dust, sound and marks to sell a collision.",
  "key": "impact-effects",
  "topic": "VFX & Physics"
 },
 {
  "cat": "Games",
  "word": "Screen-space effects",
  "how": "SKREEN SPAYS ih-FEHKTS",
  "joke": "The screenshot is an ingredient.",
  "meaning": "Use rendered image data such as color and depth to create visual effects.",
  "key": "screen-space-effects",
  "topic": "VFX & Physics"
 },
 {
  "cat": "Games",
  "word": "Screen shake",
  "how": "SKREEN SHAYK",
  "joke": "The controller punched back.",
  "meaning": "Move the view briefly to communicate impact or force.",
  "key": "screen-shake",
  "topic": "Game Feel"
 },
 {
  "cat": "Games",
  "word": "Camera look-ahead",
  "how": "KA-mer-uh LUK uh-HEHD",
  "joke": "See the pit before meeting it.",
  "meaning": "Offset the view toward the direction of travel to show upcoming hazards.",
  "key": "camera-look-ahead",
  "topic": "Game Feel"
 },
 {
  "cat": "Games",
  "word": "Animation canceling",
  "how": "a-nuh-MAY-shuhn KAN-suh-lihng",
  "joke": "Skip the sword’s closing remarks.",
  "meaning": "Allow an action to interrupt another before its animation finishes.",
  "key": "animation-canceling",
  "topic": "Game Feel"
 },
 {
  "cat": "Games",
  "word": "Haptics",
  "how": "HAP-tihks",
  "joke": "The desk is taking damage.",
  "meaning": "Send tactile feedback such as controller rumble to match events.",
  "key": "haptics",
  "topic": "Game Feel",
  "aka": "Rumble"
 },
 {
  "cat": "Games",
  "word": "Responsive controls",
  "how": "rih-SPAHN-sihv kuhn-TROHLZ",
  "joke": "I pressed jump this fiscal year.",
  "meaning": "Register input promptly and make the result visible quickly.",
  "key": "responsive-controls",
  "topic": "Game Feel"
 },
 {
  "cat": "Audio",
  "word": "Spatial audio",
  "how": "SPAY-shuhl AH-dee-oh",
  "joke": "The monster is specifically behind you.",
  "meaning": "Position sounds around the listener so direction and distance are audible.",
  "key": "spatial-audio",
  "topic": "Audio"
 },
 {
  "cat": "Audio",
  "word": "HRTF",
  "how": "AYCH AHR TEE EHF",
  "joke": "Your ears have a user profile.",
  "meaning": "A head-related transfer function models how the head and ears filter sound from different directions.",
  "key": "hrtf",
  "topic": "Audio"
 },
 {
  "cat": "Audio",
  "word": "Occlusion and obstruction",
  "how": "uh-KLOO-zhuhn uhnd uhb-STRUHK-shuhn",
  "joke": "The door has a mute button.",
  "meaning": "Obstruction blocks the direct path. Occlusion can also muffle indirect sound through a barrier.",
  "key": "occlusion-and-obstruction",
  "topic": "Audio"
 },
 {
  "cat": "Audio",
  "word": "Reverb zones",
  "how": "ree-VERB ZOHNZ",
  "joke": "The bathroom has joined the call.",
  "meaning": "Switch or blend room reflections as the listener moves between spaces.",
  "key": "reverb-zones",
  "topic": "Audio"
 },
 {
  "cat": "Audio",
  "word": "Convolution reverb",
  "how": "KAHN-vuh-loo-shuhn ree-VERB",
  "joke": "Your sneeze, live at the cathedral.",
  "meaning": "Apply a recorded impulse response to place sound in a sampled acoustic space.",
  "key": "convolution-reverb",
  "topic": "Audio"
 },
 {
  "cat": "Audio",
  "word": "Ambisonics",
  "how": "am-bih-SAH-nihks",
  "joke": "Turn your head. The orchestra stays put.",
  "meaning": "Encode a surrounding sound field that can rotate with the listener.",
  "key": "ambisonics",
  "topic": "Audio"
 },
 {
  "cat": "Audio",
  "word": "Procedural audio",
  "how": "pruh-SEE-jer-uhl AH-dee-oh",
  "joke": "That engine is doing math out loud.",
  "meaning": "Generate sound from rules or simulation instead of relying entirely on recordings.",
  "key": "procedural-audio",
  "topic": "Audio"
 },
 {
  "cat": "Audio",
  "word": "Adaptive music",
  "how": "uh-DAP-tihv MYOO-zihk",
  "joke": "The violin knows you’ve been spotted.",
  "meaning": "Change musical layers or sections as gameplay changes.",
  "key": "adaptive-music",
  "topic": "Audio"
 },
 {
  "cat": "Audio",
  "word": "Dynamic mixing",
  "how": "dy-NA-mihk MIHK-sihng",
  "joke": "Dialogue wins the explosion contest.",
  "meaning": "Rebalance sound groups during play to prioritize important cues.",
  "key": "dynamic-mixing",
  "topic": "Audio"
 },
 {
  "cat": "Audio",
  "word": "Footstep surface detection",
  "how": "FUT-stehp SER-fuhs dih-TEHK-shuhn",
  "joke": "The carpet stopped sounding like gravel.",
  "meaning": "Choose footstep sounds from the material beneath each foot.",
  "key": "footstep-surface-detection",
  "topic": "Audio"
 },
 {
  "cat": "Audio",
  "word": "Doppler effect",
  "how": "DAH-pler ih-FEHKT",
  "joke": "The ambulance sings two notes.",
  "meaning": "Relative motion changes the frequency a listener hears as a source passes.",
  "key": "doppler-effect",
  "topic": "Audio"
 },
 {
  "cat": "Audio",
  "word": "Ambient soundscapes",
  "how": "AM-bee-uhnt SOWND-skayps",
  "joke": "Somewhere, a bird is on a loop.",
  "meaning": "Layer background sounds that describe a place and its activity.",
  "key": "ambient-soundscapes",
  "topic": "Audio"
 },
 {
  "cat": "Worlds",
  "word": "World partition",
  "how": "WERLD pahr-TIH-shuhn",
  "joke": "Rent the world one block at a time.",
  "meaning": "Partition a large map into cells for streaming near the player.",
  "key": "world-partition",
  "topic": "World Building",
  "aka": "World streaming"
 },
 {
  "cat": "Worlds",
  "word": "Open world streaming",
  "how": "OH-puhn WERLD STREE-mihng",
  "joke": "The next town is downloading its pants.",
  "meaning": "Load upcoming regions while releasing distant ones without a visible level break.",
  "key": "open-world-streaming",
  "topic": "World Building"
 },
 {
  "cat": "Worlds",
  "word": "Data layers",
  "how": "DAY-tuh LAY-erz",
  "joke": "Same village, now on fire.",
  "meaning": "Group world objects into switchable sets for variants or game states.",
  "key": "data-layers",
  "topic": "World Building"
 },
 {
  "cat": "Worlds",
  "word": "Level instances",
  "how": "LEH-vuhl IHN-stuhn-suhz",
  "joke": "The tavern is a franchise.",
  "meaning": "Reuse a complete arrangement of objects in several places.",
  "key": "level-instances",
  "topic": "World Building"
 },
 {
  "cat": "Worlds",
  "word": "Landscape sculpting",
  "how": "LAND-skayp SKUHLP-tihng",
  "joke": "Move a mountain with a mouse.",
  "meaning": "Raise, carve and smooth terrain by editing its shape.",
  "key": "landscape-sculpting",
  "topic": "World Building"
 },
 {
  "cat": "Worlds",
  "word": "Spline tools",
  "how": "SPLYN TOOLZ",
  "joke": "One noodle controls the railway.",
  "meaning": "Edit curves that guide paths, fences or other repeated geometry.",
  "key": "spline-tools",
  "topic": "World Building"
 },
 {
  "cat": "Worlds",
  "word": "Road generation",
  "how": "ROHD jeh-ner-AY-shuhn",
  "joke": "The potholes were procedural.",
  "meaning": "Create road surfaces, edges and junctions from paths and terrain rules.",
  "key": "road-generation",
  "topic": "World Building"
 },
 {
  "cat": "Worlds",
  "word": "Set dressing",
  "how": "SEHT DREH-sihng",
  "joke": "An unpaid bill tells a whole story.",
  "meaning": "Arrange props to show how a space is used and who lives there.",
  "key": "set-dressing",
  "topic": "World Building"
 },
 {
  "cat": "Worlds",
  "word": "Composition",
  "how": "kahm-puh-ZIH-shuhn",
  "joke": "The barrel stole the shot.",
  "meaning": "Arrange elements within a frame to direct attention.",
  "key": "composition",
  "topic": "World Building"
 },
 {
  "cat": "Worlds",
  "word": "Leading lines",
  "how": "LEE-dihng LYNZ",
  "joke": "The fence is a very long arrow.",
  "meaning": "Guide the viewer’s eye with edges, paths or repeated forms.",
  "key": "leading-lines",
  "topic": "World Building"
 },
 {
  "cat": "Worlds",
  "word": "Value hierarchy",
  "how": "VAL-yoo HY-er-ahr-kee",
  "joke": "The exit outranks the wallpaper.",
  "meaning": "Organize light and dark shapes so important elements stand out.",
  "key": "value-hierarchy",
  "topic": "World Building"
 },
 {
  "cat": "Worlds",
  "word": "Color scripting",
  "how": "KUH-ler SKRIHP-tihng",
  "joke": "The third act turns suspiciously purple.",
  "meaning": "Plan color palettes across a sequence to support its emotional changes.",
  "key": "color-scripting",
  "topic": "World Building"
 },
 {
  "cat": "Worlds",
  "word": "Silhouette readability",
  "how": "sih-luh-WEHT ree-duh-BIH-lih-tee",
  "joke": "Can you identify this boss in a blackout?",
  "meaning": "Make objects recognizable by their outlines alone.",
  "key": "silhouette-readability",
  "topic": "World Building"
 },
 {
  "cat": "Worlds",
  "word": "Scale reference",
  "how": "SKAYL REH-fer-uhns",
  "joke": "One banana saves the architecture.",
  "meaning": "Include familiar objects to communicate how big a scene is.",
  "key": "scale-reference",
  "topic": "World Building"
 },
 {
  "cat": "Worlds",
  "word": "Clutter and props",
  "how": "KLUH-ter uhnd PRAHPS",
  "joke": "Finally, a reason for all these mugs.",
  "meaning": "Use props and small loose objects to make a space feel lived in.",
  "key": "clutter-and-props",
  "topic": "World Building"
 },
 {
  "cat": "Graphics",
  "word": "Frame budget",
  "how": "FRAYM BUH-jiht",
  "joke": "You spent it all on grass.",
  "meaning": "Divide the time available per frame across tasks. At 60 fps you get about 16.7 ms.",
  "key": "frame-budget",
  "topic": "Performance"
 },
 {
  "cat": "Graphics",
  "word": "GPU profiling",
  "how": "JEE PEE YOO PROH-fy-lihng",
  "joke": "The puddle is under investigation.",
  "meaning": "Measure graphics processor time per operation to find expensive rendering work.",
  "key": "gpu-profiling",
  "topic": "Performance"
 },
 {
  "cat": "Graphics",
  "word": "Draw call batching",
  "how": "DRAW KAWL BA-chihng",
  "joke": "One order for a thousand hats.",
  "meaning": "Combine compatible draws to reduce CPU submission overhead.",
  "key": "draw-call-batching",
  "topic": "Performance"
 },
 {
  "cat": "Graphics",
  "word": "Async compute",
  "how": "AY-sihngk kuhmp-YOOT",
  "joke": "Do the laundry while the dragon renders.",
  "meaning": "Schedule compute and graphics work to overlap when hardware and dependencies allow.",
  "key": "async-compute",
  "topic": "Performance"
 },
 {
  "cat": "Graphics",
  "word": "Shader caching",
  "how": "SHAY-der KA-shihng",
  "joke": "The spell was compiled yesterday.",
  "meaning": "Store compiled shaders for reuse to avoid repeated work.",
  "key": "shader-caching",
  "topic": "Performance"
 },
 {
  "cat": "Graphics",
  "word": "PSO precaching",
  "how": "PEE EHS OH pree-KA-shihng",
  "joke": "Load the explosion before the grenade.",
  "meaning": "Prepare pipeline state objects before their first draw to reduce gameplay hitches.",
  "key": "pso-precaching",
  "topic": "Performance"
 },
 {
  "cat": "Graphics",
  "word": "Variable rate shading",
  "how": "VEHR-ee-uh-buhl RAYT SHAY-dihng",
  "joke": "The corners are on economy class.",
  "meaning": "Shade less important regions more coarsely to save processing time.",
  "key": "variable-rate-shading",
  "topic": "Performance"
 },
 {
  "cat": "Graphics",
  "word": "Overdraw reduction",
  "how": "OH-ver-draw ruh-DUHK-shuhn",
  "joke": "Stop painting behind the fridge.",
  "meaning": "Avoid shading the same screen pixels repeatedly when later layers cover them.",
  "key": "overdraw-reduction",
  "topic": "Performance"
 },
 {
  "cat": "Graphics",
  "word": "Memory streaming",
  "how": "MEH-mer-ee STREE-mihng",
  "joke": "The castle checked out of RAM.",
  "meaning": "Bring data into memory as needed and evict unused assets to stay within budget.",
  "key": "memory-streaming",
  "topic": "Performance"
 },
 {
  "cat": "Graphics",
  "word": "Bindless rendering",
  "how": "BYND-luhs REHN-der-ihng",
  "joke": "The textures got a buffet.",
  "meaning": "Let shaders index large pools of resources directly instead of rebinding each draw.",
  "key": "bindless-rendering",
  "topic": "Performance"
 },
 {
  "cat": "Graphics",
  "word": "Render graph",
  "how": "REHN-der GRAF",
  "joke": "A family tree for the final pixel.",
  "meaning": "Declare rendering passes and their resource dependencies so the engine can schedule work.",
  "key": "render-graph",
  "topic": "Performance"
 },
 {
  "cat": "Design",
  "word": "Baseline grid",
  "how": "BAY-slyn GRIHD",
  "joke": "The paragraphs are marching.",
  "meaning": "Align lines of type to a repeating vertical rhythm.",
  "tags": "",
  "key": "baseline-grid",
  "topic": "Layout & typography"
 },
 {
  "cat": "Design",
  "word": "Cap height",
  "how": "KAP HYT",
  "joke": "Measure the H. The O is cheating.",
  "meaning": "The height of a flat capital letter above the baseline.",
  "tags": "",
  "key": "cap-height",
  "topic": "Layout & typography"
 },
 {
  "cat": "Design",
  "word": "X-height",
  "how": "EHKS HYT",
  "joke": "Same size, bigger personality.",
  "meaning": "The height of a lowercase x, useful for comparing how large fonts feel.",
  "tags": "",
  "key": "x-height",
  "topic": "Layout & typography"
 },
 {
  "cat": "Design",
  "word": "Tracking",
  "how": "TRA-kihng",
  "joke": "Give the entire sentence legroom.",
  "meaning": "Change spacing across a run of letters.",
  "tags": "",
  "key": "tracking",
  "topic": "Layout & typography"
 },
 {
  "cat": "Design",
  "word": "Leading",
  "how": "LED-ing",
  "joke": "The lines need a little space.",
  "meaning": "The distance between consecutive text baselines.",
  "tags": "",
  "key": "leading",
  "topic": "Layout & typography"
 },
 {
  "cat": "Design",
  "word": "Optical sizing",
  "how": "AHP-tih-kuhl SY-zihng",
  "joke": "The tiny font brought thicker glasses.",
  "meaning": "Adjust letter shapes for the size at which they will be read.",
  "tags": "",
  "key": "optical-sizing",
  "topic": "Layout & typography"
 },
 {
  "cat": "Design",
  "word": "Ligatures",
  "how": "LIH-guh-cherz",
  "joke": "The f and i made it official.",
  "meaning": "Combine adjacent letters into one designed glyph.",
  "tags": "",
  "key": "ligatures",
  "topic": "Layout & typography"
 },
 {
  "cat": "Design",
  "word": "Variable fonts",
  "how": "VEHR-ee-uh-buhl FAHNTS",
  "joke": "One font, 900 moods.",
  "meaning": "Adjust weight, width or other axes inside a single font file.",
  "tags": "",
  "key": "variable-fonts",
  "topic": "Layout & typography"
 },
 {
  "cat": "Design",
  "word": "Modular scale",
  "how": "MAH-juh-ler SKAYL",
  "joke": "The headings have DNA.",
  "meaning": "Build a family of sizes by multiplying by a consistent ratio.",
  "tags": "",
  "key": "modular-scale",
  "topic": "Layout & typography"
 },
 {
  "cat": "Design",
  "word": "Gutter",
  "how": "GUH-ter",
  "joke": "Two cards need a hallway.",
  "meaning": "Leave space between columns or tiles.",
  "tags": "",
  "key": "gutter",
  "topic": "Layout & typography"
 },
 {
  "cat": "Design",
  "word": "Negative space",
  "how": "NEH-guh-tihv SPAYS",
  "joke": "The client wants it filled.",
  "meaning": "Use empty areas to give shapes definition and focus.",
  "tags": "",
  "key": "negative-space",
  "topic": "Layout & typography"
 },
 {
  "cat": "Design",
  "word": "Contrast ratio",
  "how": "KAHN-trast RAY-shee-oh",
  "joke": "Gray on grayer has failed inspection.",
  "meaning": "Compare foreground and background luminance to evaluate readability.",
  "tags": "",
  "key": "contrast-ratio",
  "topic": "Interaction & accessibility"
 },
 {
  "cat": "Design",
  "word": "Focus ring",
  "how": "FOH-kuhs RIHNG",
  "joke": "Where is Tab taking me?",
  "meaning": "Show which control will respond to keyboard input.",
  "tags": "",
  "key": "focus-ring",
  "topic": "Interaction & accessibility"
 },
 {
  "cat": "Design",
  "word": "Touch target",
  "how": "TUHCH TAHR-guht",
  "joke": "Designed for a thumb with rent to pay.",
  "meaning": "The interactive area around a control, often larger than its icon.",
  "tags": "",
  "key": "touch-target",
  "topic": "Interaction & accessibility"
 },
 {
  "cat": "Design",
  "word": "Fitts’s law",
  "how": "FITS LAW",
  "joke": "Why is Delete the biggest button?",
  "meaning": "Large nearby targets generally take less time to acquire.",
  "tags": "",
  "key": "fitts-s-law",
  "topic": "Interaction & accessibility"
 },
 {
  "cat": "Design",
  "word": "Information scent",
  "how": "ihn-fer-MAY-shuhn SEHNT",
  "joke": "I can smell the settings page.",
  "meaning": "Use labels and previews that help people predict where a link goes.",
  "tags": "",
  "key": "information-scent",
  "topic": "Interaction & accessibility"
 },
 {
  "cat": "Design",
  "word": "Design tokens",
  "how": "dih-ZYN TOH-kuhnz",
  "joke": "Rebrand the company in one line.",
  "meaning": "Name reusable values like color and spacing so changes propagate.",
  "tags": "",
  "key": "design-tokens",
  "topic": "Interaction & accessibility"
 },
 {
  "cat": "Design",
  "word": "Component variants",
  "how": "kuhm-POH-nuhnt VEHR-ee-uhnts",
  "joke": "One button, twelve outfits.",
  "meaning": "Define related states or sizes of one reusable component.",
  "tags": "",
  "key": "component-variants",
  "topic": "Interaction & accessibility"
 },
 {
  "cat": "Design",
  "word": "Responsive breakpoints",
  "how": "rih-SPAHN-sihv BRAYK-poynts",
  "joke": "The sidebar has left the building.",
  "meaning": "Change the layout at widths where content needs a different arrangement.",
  "tags": "",
  "key": "responsive-breakpoints",
  "topic": "Interaction & accessibility"
 },
 {
  "cat": "Design",
  "word": "Reduced motion",
  "how": "ruh-DOOST MOH-shuhn",
  "joke": "The checkout stopped doing backflips.",
  "meaning": "Respect a preference to minimize nonessential movement.",
  "tags": "",
  "key": "reduced-motion",
  "topic": "Interaction & accessibility"
 },
 {
  "cat": "Design",
  "word": "Optimistic updates",
  "how": "ahp-tuh-MIH-stihk uhp-DAYTS",
  "joke": "Briefly, I was rich.",
  "meaning": "Show an expected result immediately and recover if saving fails.",
  "tags": "",
  "key": "optimistic-updates",
  "topic": "Interaction & accessibility"
 },
 {
  "cat": "Art",
  "word": "Chiaroscuro lighting",
  "how": "kee-ahr-uhsk-YU-roh LY-tihng",
  "joke": "That pear has secrets.",
  "meaning": "Build form with a dramatic arrangement of light and dark.",
  "tags": "",
  "key": "chiaroscuro-lighting",
  "topic": "Print & image making"
 },
 {
  "cat": "Art",
  "word": "Crosshatching",
  "how": "KRAW-sha-chihng",
  "joke": "An argument between two combs.",
  "meaning": "Overlap groups of lines to deepen shadows.",
  "tags": "",
  "key": "crosshatching",
  "topic": "Print & image making"
 },
 {
  "cat": "Art",
  "word": "Stippling",
  "how": "STIH-plihng",
  "joke": "A million dots walked into a portrait.",
  "meaning": "Build value with the density of tiny marks.",
  "tags": "",
  "key": "stippling",
  "topic": "Print & image making"
 },
 {
  "cat": "Art",
  "word": "Screen printing",
  "how": "SKREEN PRIHN-tihng",
  "joke": "Every color demands another pass.",
  "meaning": "Force ink through open areas of a mesh stencil.",
  "tags": "",
  "key": "screen-printing",
  "topic": "Print & image making"
 },
 {
  "cat": "Art",
  "word": "Woodcut",
  "how": "WUD-kuht",
  "joke": "Undo requires a new tree.",
  "meaning": "Carve away areas of a block and print the raised surface.",
  "tags": "",
  "key": "woodcut",
  "topic": "Print & image making"
 },
 {
  "cat": "Art",
  "word": "Linocut",
  "how": "LY-noh-kuht",
  "joke": "The kitchen floor found purpose.",
  "meaning": "Cut a design into linoleum and ink its raised areas.",
  "tags": "",
  "key": "linocut",
  "topic": "Print & image making"
 },
 {
  "cat": "Art",
  "word": "Overprinting",
  "how": "oh-ver-PRIHN-tihng",
  "joke": "Yellow and blue made plans.",
  "meaning": "Print one ink on top of another to mix or darken colors.",
  "tags": "",
  "key": "overprinting",
  "topic": "Print & image making"
 },
 {
  "cat": "Art",
  "word": "Registration marks",
  "how": "reh-jih-STRAY-shuhn MAHRKS",
  "joke": "Please assemble the face correctly.",
  "meaning": "Use alignment targets to line up separate printing plates.",
  "tags": "",
  "key": "registration-marks",
  "topic": "Print & image making"
 },
 {
  "cat": "Art",
  "word": "Dithering",
  "how": "DIH-ther-ihng",
  "joke": "Four colors, infinite checkerboards.",
  "meaning": "Arrange limited colors in patterns to suggest more tones.",
  "tags": "",
  "key": "dithering",
  "topic": "Print & image making"
 },
 {
  "cat": "Art",
  "word": "Posterization",
  "how": "poh-ster-ih-ZAY-shuhn",
  "joke": "The sunset has stairs.",
  "meaning": "Reduce continuous tones to clearly separated color bands.",
  "tags": "",
  "key": "posterization",
  "topic": "Print & image making"
 },
 {
  "cat": "Art",
  "word": "Silkscreen grain",
  "how": "SIHLK-skreen GRAYN",
  "joke": "The ink missed a few meetings.",
  "meaning": "Imitate the irregular ink coverage of a mesh print.",
  "tags": "",
  "key": "silkscreen-grain",
  "topic": "Print & image making"
 },
 {
  "cat": "Art",
  "word": "Art Nouveau",
  "how": "AHRT noo-VOH",
  "joke": "The door handle grew vines.",
  "meaning": "Use botanical forms and long flowing curves in decorative design.",
  "tags": "",
  "key": "art-nouveau",
  "topic": "Styles & palettes"
 },
 {
  "cat": "Art",
  "word": "Art Deco",
  "how": "AHRT DEH-koh",
  "joke": "The elevator owns a tuxedo.",
  "meaning": "Use geometric ornament, symmetry and stepped forms.",
  "tags": "",
  "key": "art-deco",
  "topic": "Styles & palettes"
 },
 {
  "cat": "Art",
  "word": "Constructivism",
  "how": "kuhn-STRUHK-tih-vih-zuhm",
  "joke": "The triangle has a manifesto.",
  "meaning": "Build bold arrangements from geometric forms, typography and dynamic diagonals.",
  "tags": "",
  "key": "constructivism",
  "topic": "Styles & palettes"
 },
 {
  "cat": "Art",
  "word": "Swiss style",
  "how": "SWIHS STYL",
  "joke": "Even the chaos is punctual.",
  "meaning": "Use grids, clear type and asymmetric layouts for visual order.",
  "tags": "",
  "key": "swiss-style",
  "topic": "Styles & palettes"
 },
 {
  "cat": "Art",
  "word": "Surrealism",
  "how": "ser-EE-lih-zuhm",
  "joke": "The fish is our landlord.",
  "meaning": "Combine familiar things in dreamlike or impossible situations.",
  "tags": "",
  "key": "surrealism",
  "topic": "Styles & palettes"
 },
 {
  "cat": "Art",
  "word": "Cel shading",
  "how": "SEHL SHAY-dihng",
  "joke": "Your toaster is in an anime.",
  "meaning": "Quantize lighting into distinct bands for a drawn appearance.",
  "tags": "",
  "key": "cel-shading",
  "topic": "Styles & palettes"
 },
 {
  "cat": "Art",
  "word": "Limited palette",
  "how": "LIH-muh-tuhd PA-luht",
  "joke": "The rainbow took layoffs.",
  "meaning": "Constrain the available colors to unify an image.",
  "tags": "",
  "key": "limited-palette",
  "topic": "Styles & palettes"
 },
 {
  "cat": "Art",
  "word": "Complementary colors",
  "how": "kahm-pluh-MEHN-tree KUH-lerz",
  "joke": "Orange and blue got another movie deal.",
  "meaning": "Choose opposite hues on a color wheel for contrast.",
  "tags": "",
  "key": "complementary-colors",
  "topic": "Styles & palettes"
 },
 {
  "cat": "Art",
  "word": "Analogous colors",
  "how": "uh-NA-luh-guhs KUH-lerz",
  "joke": "Green brought its cousins.",
  "meaning": "Choose neighboring hues to build a harmonious palette.",
  "tags": "",
  "key": "analogous-colors",
  "topic": "Styles & palettes"
 },
 {
  "cat": "Art",
  "word": "Isometric projection",
  "how": "eye-suh-MEH-trihk pruh-JEHK-shuhn",
  "joke": "Every room looks like a board game.",
  "meaning": "Project three perpendicular axes with equal scale and no distance shrinkage.",
  "tags": "",
  "key": "isometric-projection",
  "topic": "Styles & palettes"
 },
 {
  "cat": "Writing",
  "word": "Alliteration",
  "how": "uh-LIH-ter-ay-shuhn",
  "joke": "Big brave buttons break builds.",
  "meaning": "Repeat nearby opening consonant sounds to create rhythm.",
  "tags": "",
  "key": "alliteration",
  "topic": "Rhetoric & rhythm"
 },
 {
  "cat": "Writing",
  "word": "Assonance",
  "how": "A-suh-nuhns",
  "joke": "Slow code rolls home.",
  "meaning": "Repeat vowel sounds in neighboring stressed syllables.",
  "tags": "",
  "key": "assonance",
  "topic": "Rhetoric & rhythm"
 },
 {
  "cat": "Writing",
  "word": "Consonance",
  "how": "KAHN-suh-nuhns",
  "joke": "The clock ticks back.",
  "meaning": "Repeat consonant sounds within or across words.",
  "tags": "",
  "key": "consonance",
  "topic": "Rhetoric & rhythm"
 },
 {
  "cat": "Writing",
  "word": "Chiasmus",
  "how": "ky-AZ-muhs",
  "joke": "We shape the prompt. The prompt shapes us.",
  "meaning": "Reverse the structure of one phrase in the next.",
  "tags": "",
  "key": "chiasmus",
  "topic": "Rhetoric & rhythm"
 },
 {
  "cat": "Writing",
  "word": "Epistrophe",
  "how": "ih-PIH-struh-fee",
  "joke": "We ship on Friday. We cry on Friday.",
  "meaning": "Repeat a phrase at the ends of successive clauses.",
  "tags": "",
  "key": "epistrophe",
  "topic": "Rhetoric & rhythm"
 },
 {
  "cat": "Writing",
  "word": "Tricolon",
  "how": "try-KOH-luhn",
  "joke": "AI. AI. AI.",
  "meaning": "Arrange three parallel phrases for rhythm or emphasis.",
  "tags": "",
  "key": "tricolon",
  "topic": "Rhetoric & rhythm"
 },
 {
  "cat": "Writing",
  "word": "Asyndeton",
  "how": "uh-SIHN-dih-tuhn",
  "joke": "Built, shipped, panicked.",
  "meaning": "Leave out expected conjunctions to accelerate a list.",
  "tags": "",
  "key": "asyndeton",
  "topic": "Rhetoric & rhythm"
 },
 {
  "cat": "Writing",
  "word": "Polysyndeton",
  "how": "pah-lee-SIHN-dih-tuhn",
  "joke": "And bugs and meetings and bugs.",
  "meaning": "Repeat conjunctions to make a list feel expansive.",
  "tags": "",
  "key": "polysyndeton",
  "topic": "Rhetoric & rhythm"
 },
 {
  "cat": "Writing",
  "word": "Juxtaposition",
  "how": "juhk-stuh-puh-ZIH-shuhn",
  "joke": "Luxury apartment. Shared spoon.",
  "meaning": "Place contrasting details next to each other for effect.",
  "tags": "",
  "key": "juxtaposition",
  "topic": "Rhetoric & rhythm"
 },
 {
  "cat": "Writing",
  "word": "Understatement",
  "how": "UHN-der-stayt-muhnt",
  "joke": "Production is mildly on fire.",
  "meaning": "Describe something with deliberate restraint.",
  "tags": "",
  "key": "understatement",
  "topic": "Rhetoric & rhythm"
 },
 {
  "cat": "Writing",
  "word": "Subtext",
  "how": "SUHB-tehkst",
  "joke": "Fine means deploy at your own risk.",
  "meaning": "Convey a second meaning beneath the spoken words.",
  "tags": "",
  "key": "subtext",
  "topic": "Story & dialogue"
 },
 {
  "cat": "Writing",
  "word": "Foreshadowing",
  "how": "fawr-SHA-doh-ihng",
  "joke": "That suspicious barrel has an agent.",
  "meaning": "Plant an early detail that hints at a later event.",
  "tags": "",
  "key": "foreshadowing",
  "topic": "Story & dialogue"
 },
 {
  "cat": "Writing",
  "word": "Dramatic irony",
  "how": "druh-MA-tihk EYE-ruh-nee",
  "joke": "He thinks the demo is local.",
  "meaning": "Give the audience information a character lacks.",
  "tags": "",
  "key": "dramatic-irony",
  "topic": "Story & dialogue"
 },
 {
  "cat": "Writing",
  "word": "Unreliable narrator",
  "how": "uhn-rih-LY-uh-buhl NEHR-ay-ter",
  "joke": "All tests passed, he whispered.",
  "meaning": "Tell the story through a voice whose account readers should question.",
  "tags": "",
  "key": "unreliable-narrator",
  "topic": "Story & dialogue"
 },
 {
  "cat": "Writing",
  "word": "Cold open",
  "how": "KOHLD OH-puhn",
  "joke": "The explosion goes before the logo.",
  "meaning": "Start with a scene before the title or introduction.",
  "tags": "",
  "key": "cold-open",
  "topic": "Story & dialogue"
 },
 {
  "cat": "Writing",
  "word": "Inciting incident",
  "how": "ihn-SY-tihng IHN-suh-duhnt",
  "joke": "Someone replied all.",
  "meaning": "Introduce the event that disrupts ordinary life and starts the plot.",
  "tags": "",
  "key": "inciting-incident",
  "topic": "Story & dialogue"
 },
 {
  "cat": "Writing",
  "word": "Red herring",
  "how": "REHD HEHR-ihng",
  "joke": "We spent three episodes blaming DNS.",
  "meaning": "Offer a plausible clue that leads the audience astray.",
  "tags": "",
  "key": "red-herring",
  "topic": "Story & dialogue"
 },
 {
  "cat": "Writing",
  "word": "Callback",
  "how": "KAWL-bak",
  "joke": "The barrel is back.",
  "meaning": "Reuse an earlier detail later for recognition or a payoff.",
  "tags": "",
  "key": "callback",
  "topic": "Story & dialogue"
 },
 {
  "cat": "Writing",
  "word": "Free indirect speech",
  "how": "FREE ihn-der-EHKT SPEECH",
  "joke": "Of course the compiler hated him.",
  "meaning": "Let a character’s voice color third-person narration without quotation marks.",
  "tags": "",
  "key": "free-indirect-speech",
  "topic": "Story & dialogue"
 },
 {
  "cat": "Writing",
  "word": "Scene transition",
  "how": "SEEN tran-ZIH-shuhn",
  "joke": "Meanwhile, in another tab.",
  "meaning": "Bridge a change in place, time or viewpoint with a cue.",
  "tags": "",
  "key": "scene-transition",
  "topic": "Story & dialogue"
 },
 {
  "cat": "Writing",
  "word": "Exposition",
  "how": "ehk-spuh-ZIH-shuhn",
  "joke": "As you know, my lifelong brother…",
  "meaning": "Give the audience background needed to follow the story.",
  "tags": "",
  "key": "exposition",
  "topic": "Story & dialogue"
 },
 {
  "cat": "Music",
  "word": "Swing",
  "how": "SWIHNG",
  "joke": "The drummer took the scenic route.",
  "meaning": "Delay alternate subdivisions to create an uneven groove.",
  "tags": "",
  "key": "swing",
  "topic": "Rhythm & harmony"
 },
 {
  "cat": "Music",
  "word": "Quantization",
  "how": "kwahn-tuh-ZAY-shuhn",
  "joke": "The drummer has been corrected.",
  "meaning": "Move note timing or pitch toward a chosen grid.",
  "tags": "",
  "key": "quantization",
  "topic": "Rhythm & harmony"
 },
 {
  "cat": "Music",
  "word": "Humanization",
  "how": "hyoo-muh-nih-ZAY-shuhn",
  "joke": "Put some drummer back.",
  "meaning": "Vary timing, velocity or pitch slightly to loosen programmed parts.",
  "tags": "",
  "key": "humanization",
  "topic": "Rhythm & harmony"
 },
 {
  "cat": "Music",
  "word": "Backbeat",
  "how": "BAK-beet",
  "joke": "Clap here. Please.",
  "meaning": "Accent beats two and four in a typical four-beat groove.",
  "tags": "",
  "key": "backbeat",
  "topic": "Rhythm & harmony"
 },
 {
  "cat": "Music",
  "word": "Triplets",
  "how": "TRIH-pluhts",
  "joke": "One more note squeezed into the cab.",
  "meaning": "Fit three equal notes into the time normally taken by two of the same value.",
  "tags": "",
  "key": "triplets",
  "topic": "Rhythm & harmony"
 },
 {
  "cat": "Music",
  "word": "Cross rhythm",
  "how": "KRAWS RIH-thuhm",
  "joke": "The hands are in different meetings.",
  "meaning": "Play an accent pattern that conflicts with the underlying beat.",
  "tags": "",
  "key": "cross-rhythm",
  "topic": "Rhythm & harmony"
 },
 {
  "cat": "Music",
  "word": "Pedal tone",
  "how": "PEH-duhl TOHN",
  "joke": "The bass refuses to move.",
  "meaning": "Hold or repeat one note while harmonies change around it.",
  "tags": "",
  "key": "pedal-tone",
  "topic": "Rhythm & harmony"
 },
 {
  "cat": "Music",
  "word": "Voice leading",
  "how": "VOYS LEH-dihng",
  "joke": "Shortest commute for a chord.",
  "meaning": "Shape how individual notes move from chord to chord.",
  "tags": "",
  "key": "voice-leading",
  "topic": "Rhythm & harmony"
 },
 {
  "cat": "Music",
  "word": "Chord inversion",
  "how": "KAWRD ihn-VER-zhuhn",
  "joke": "Same notes, new downstairs neighbor.",
  "meaning": "Put a chord member other than its root in the bass.",
  "tags": "",
  "key": "chord-inversion",
  "topic": "Rhythm & harmony"
 },
 {
  "cat": "Music",
  "word": "Modal interchange",
  "how": "MOH-duhl ihn-ter-CHAYNJ",
  "joke": "Major borrowed minor’s hoodie.",
  "meaning": "Borrow chords from a parallel mode to change the mood.",
  "tags": "",
  "key": "modal-interchange",
  "topic": "Rhythm & harmony"
 },
 {
  "cat": "Music",
  "word": "Counterpoint",
  "how": "KOWN-ter-poynt",
  "joke": "Two people talking and both are right.",
  "meaning": "Combine independent melodic lines that make sense together.",
  "tags": "",
  "key": "counterpoint",
  "topic": "Rhythm & harmony"
 },
 {
  "cat": "Music",
  "word": "Oscillator",
  "how": "AH-suh-lay-ter",
  "joke": "The beep factory.",
  "meaning": "Generate a repeating waveform as a sound source.",
  "tags": "",
  "key": "oscillator",
  "topic": "Synthesis & production"
 },
 {
  "cat": "Music",
  "word": "Low-pass filter",
  "how": "LOH PAS FIHL-ter",
  "joke": "The party heard from the hallway.",
  "meaning": "Attenuate frequencies above a chosen cutoff.",
  "tags": "",
  "key": "low-pass-filter",
  "topic": "Synthesis & production"
 },
 {
  "cat": "Music",
  "word": "Resonance",
  "how": "REH-zuh-nuhns",
  "joke": "The squelch knob.",
  "meaning": "Emphasize a band near a filter’s cutoff.",
  "tags": "",
  "key": "resonance",
  "topic": "Synthesis & production"
 },
 {
  "cat": "Music",
  "word": "ADSR envelope",
  "how": "AY DEE EHS AHR EHN-vuh-lohp",
  "joke": "How a beep is born and dies.",
  "meaning": "Shape a parameter over attack, decay, sustain and release.",
  "tags": "",
  "key": "adsr-envelope",
  "topic": "Synthesis & production"
 },
 {
  "cat": "Music",
  "word": "Frequency modulation",
  "how": "FREEK-wuhn-see mah-juh-LAY-shuhn",
  "joke": "One beep bullies another.",
  "meaning": "Vary an oscillator’s frequency with another signal to create new harmonics.",
  "tags": "",
  "key": "frequency-modulation",
  "topic": "Synthesis & production"
 },
 {
  "cat": "Music",
  "word": "Wavetable synthesis",
  "how": "WAYV-tay-buhl SIHN-thuh-suhs",
  "joke": "Flipbook for your ears.",
  "meaning": "Move through stored waveforms to change timbre over time.",
  "tags": "",
  "key": "wavetable-synthesis",
  "topic": "Synthesis & production"
 },
 {
  "cat": "Music",
  "word": "Unison detuning",
  "how": "YOO-nuh-suhn dee-TOO-nihng",
  "joke": "A choir of almost correct robots.",
  "meaning": "Layer slightly detuned voices to widen and thicken a sound.",
  "tags": "",
  "key": "unison-detuning",
  "topic": "Synthesis & production"
 },
 {
  "cat": "Music",
  "word": "Tape saturation",
  "how": "TAYP sa-cher-AY-shuhn",
  "joke": "Warmth without the rewinding.",
  "meaning": "Use gradual nonlinear distortion to imitate an overloaded tape recorder.",
  "tags": "",
  "key": "tape-saturation",
  "topic": "Synthesis & production"
 },
 {
  "cat": "Music",
  "word": "Parallel compression",
  "how": "PEHR-uh-lehl kuhm-PREH-shuhn",
  "joke": "The quiet drummer got a clone.",
  "meaning": "Mix a heavily compressed copy with a dry signal to add density.",
  "tags": "",
  "key": "parallel-compression",
  "topic": "Synthesis & production"
 },
 {
  "cat": "Music",
  "word": "Transient shaping",
  "how": "TRAN-zhuhnt SHAY-pihng",
  "joke": "More kick in the kick.",
  "meaning": "Adjust the attack or sustain of a sound independently.",
  "tags": "",
  "key": "transient-shaping",
  "topic": "Synthesis & production"
 },
 {
  "cat": "Music",
  "word": "Time stretching",
  "how": "TYM STREH-chihng",
  "joke": "A very long Tuesday in the same key.",
  "meaning": "Change duration while keeping pitch roughly stable.",
  "tags": "",
  "key": "time-stretching",
  "topic": "Synthesis & production"
 },
 {
  "cat": "Audio",
  "word": "Gain staging",
  "how": "GAYN STAY-jihng",
  "joke": "Everybody stop turning it up.",
  "meaning": "Set levels at each processing step to avoid noise and overload.",
  "tags": "",
  "key": "gain-staging",
  "topic": "Mixing & acoustics"
 },
 {
  "cat": "Audio",
  "word": "Headroom",
  "how": "HEH-droom",
  "joke": "Reserved parking for explosions.",
  "meaning": "Leave room between signal peaks and the maximum level.",
  "tags": "",
  "key": "headroom",
  "topic": "Mixing & acoustics"
 },
 {
  "cat": "Audio",
  "word": "Noise gate",
  "how": "NOYZ GAYT",
  "joke": "The keyboard has been evicted.",
  "meaning": "Attenuate audio that falls below a chosen threshold.",
  "tags": "",
  "key": "noise-gate",
  "topic": "Mixing & acoustics"
 },
 {
  "cat": "Audio",
  "word": "Limiter",
  "how": "LIH-mih-ter",
  "joke": "The scream has a speed limit.",
  "meaning": "Constrain peaks above a set ceiling.",
  "tags": "",
  "key": "limiter",
  "topic": "Mixing & acoustics"
 },
 {
  "cat": "Audio",
  "word": "Equalization",
  "how": "eek-wuh-lih-ZAY-shuhn",
  "joke": "The mud was at 250 hertz.",
  "meaning": "Boost or cut selected frequency ranges.",
  "tags": "",
  "key": "equalization",
  "topic": "Mixing & acoustics"
 },
 {
  "cat": "Audio",
  "word": "Phase cancellation",
  "how": "FAYZ kan-suh-LAY-shuhn",
  "joke": "Two microphones make zero microphones.",
  "meaning": "Opposing waveforms reduce each other when combined.",
  "tags": "",
  "key": "phase-cancellation",
  "topic": "Mixing & acoustics"
 },
 {
  "cat": "Audio",
  "word": "Early reflections",
  "how": "ER-lee rih-FLEHK-shuhnz",
  "joke": "The walls answer roll call.",
  "meaning": "Model the first echoes that reveal room size and shape.",
  "tags": "",
  "key": "early-reflections",
  "topic": "Mixing & acoustics"
 },
 {
  "cat": "Audio",
  "word": "Pre-delay",
  "how": "PREE dih-LAY",
  "joke": "The cathedral has ping.",
  "meaning": "Set the gap between direct sound and the start of reverb.",
  "tags": "",
  "key": "pre-delay",
  "topic": "Mixing & acoustics"
 },
 {
  "cat": "Audio",
  "word": "Distance attenuation",
  "how": "DIH-stuhns uh-tehn-yoo-AY-shuhn",
  "joke": "At last, a quieter bard.",
  "meaning": "Reduce a sound’s level as the listener moves away.",
  "tags": "",
  "key": "distance-attenuation",
  "topic": "Mixing & acoustics"
 },
 {
  "cat": "Audio",
  "word": "Loudness normalization",
  "how": "LOWD-nuhs nawr-muh-lih-ZAY-shuhn",
  "joke": "The ad has lost its megaphone.",
  "meaning": "Adjust overall gain toward a consistent perceived loudness target.",
  "tags": "",
  "key": "loudness-normalization",
  "topic": "Mixing & acoustics"
 },
 {
  "cat": "Cinematography",
  "word": "Dolly in",
  "how": "DAH-lee ihn",
  "joke": "The audience wants a closer look.",
  "meaning": "Physically move the camera closer to change perspective during the shot.",
  "tags": "",
  "key": "dolly-in",
  "topic": "Shots & editing"
 },
 {
  "cat": "Cinematography",
  "word": "Whip pan",
  "how": "WIHP PAN",
  "joke": "The camera saw a squirrel.",
  "meaning": "Pan so quickly that motion blur can conceal a cut.",
  "tags": "",
  "key": "whip-pan",
  "topic": "Shots & editing"
 },
 {
  "cat": "Cinematography",
  "word": "Over-the-shoulder shot",
  "how": "OH-ver thuh SHOHL-der SHAHT",
  "joke": "Costarring the back of a head.",
  "meaning": "Frame the subject past another person’s shoulder to establish their relationship.",
  "tags": "",
  "key": "over-the-shoulder-shot",
  "topic": "Shots & editing"
 },
 {
  "cat": "Cinematography",
  "word": "Long take",
  "how": "LAWNG TAYK",
  "joke": "Somebody please remember the line.",
  "meaning": "Let a shot continue without an edit for an extended period.",
  "tags": "",
  "key": "long-take",
  "topic": "Shots & editing"
 },
 {
  "cat": "Cinematography",
  "word": "Shot reverse shot",
  "how": "SHAHT rih-VERS SHAHT",
  "joke": "The camera is watching tennis.",
  "meaning": "Alternate viewpoints between two participants in a conversation.",
  "tags": "",
  "key": "shot-reverse-shot",
  "topic": "Shots & editing"
 },
 {
  "cat": "Cinematography",
  "word": "J-cut",
  "how": "JAY KUHT",
  "joke": "Tomorrow called early.",
  "meaning": "Start the next scene’s audio before its picture appears.",
  "tags": "",
  "key": "j-cut",
  "topic": "Shots & editing"
 },
 {
  "cat": "Cinematography",
  "word": "L-cut",
  "how": "EHL KUHT",
  "joke": "The argument followed us home.",
  "meaning": "Let the previous shot’s sound continue over the next image.",
  "tags": "",
  "key": "l-cut",
  "topic": "Shots & editing"
 },
 {
  "cat": "Cinematography",
  "word": "Jump cut",
  "how": "JUHMP KUHT",
  "joke": "Three hours of chopping onions, gone.",
  "meaning": "Cut between similar framings to make a time skip visible.",
  "tags": "",
  "key": "jump-cut",
  "topic": "Shots & editing"
 },
 {
  "cat": "Cinematography",
  "word": "Negative fill",
  "how": "NEH-guh-tihv FIHL",
  "joke": "Expensive black laundry.",
  "meaning": "Use dark surfaces to absorb bounce light and deepen shadows.",
  "tags": "",
  "key": "negative-fill",
  "topic": "Shots & editing"
 },
 {
  "cat": "Cinematography",
  "word": "Split diopter",
  "how": "SPLIHT dy-AHP-ter",
  "joke": "Both suspects are suspiciously sharp.",
  "meaning": "Bring separate near and far regions into focus using a partial lens.",
  "tags": "",
  "key": "split-diopter",
  "topic": "Shots & editing"
 },
 {
  "cat": "Games",
  "word": "Hitbox",
  "how": "HIHT-bahks",
  "joke": "That sword has excellent Wi-Fi.",
  "meaning": "Define the space where an attack can connect.",
  "tags": "",
  "key": "hitbox",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Hurtbox",
  "how": "HERT-bahks",
  "joke": "Apparently my hat has health.",
  "meaning": "Define where a character can receive a hit.",
  "tags": "",
  "key": "hurtbox",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Invincibility frames",
  "how": "ihn-vihn-suh-BIH-lih-tee FRAYMZ",
  "joke": "I rolled through a building.",
  "meaning": "Grant brief immunity to damage during part of an action, often a dodge.",
  "tags": "",
  "key": "invincibility-frames",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Parry window",
  "how": "PEHR-ee WIHN-doh",
  "joke": "You were one sneeze late.",
  "meaning": "Set the interval in which a defensive input deflects an attack.",
  "tags": "",
  "key": "parry-window",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Startup frames",
  "how": "STAHR-tuhp FRAYMZ",
  "joke": "The sword is thinking.",
  "meaning": "Count the frames before an attack becomes active.",
  "tags": "",
  "key": "startup-frames",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Recovery frames",
  "how": "rih-KUHV-ree FRAYMZ",
  "joke": "I have time to regret that swing.",
  "meaning": "Set how long a character remains committed after an action.",
  "tags": "",
  "key": "recovery-frames",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Attack telegraph",
  "how": "uh-TAK TEH-luh-graf",
  "joke": "Boss raises elbow. Prepare obituary.",
  "meaning": "Signal an incoming attack through a readable pose, sound or effect.",
  "tags": "",
  "key": "attack-telegraph",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Poise",
  "how": "POYZ",
  "joke": "The knight ignored the frying pan.",
  "meaning": "Determine how much impact a character resists before staggering.",
  "tags": "",
  "key": "poise",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Stagger",
  "how": "STA-ger",
  "joke": "My turn has been postponed.",
  "meaning": "Briefly interrupt a character after enough impact or a particular hit.",
  "tags": "",
  "key": "stagger",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Dodge roll",
  "how": "DAHJ ROHL",
  "joke": "Advanced travel for people in armor.",
  "meaning": "Move quickly out of danger, often with a short period of immunity.",
  "tags": "",
  "key": "dodge-roll",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Stamina management",
  "how": "STA-muh-nuh MA-nuhj-muhnt",
  "joke": "Saving enough breath to panic.",
  "meaning": "Budget a limited resource across attacks, movement and defense.",
  "tags": "",
  "key": "stamina-management",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Lock-on targeting",
  "how": "LAHK AHN TAHR-guh-tihng",
  "joke": "I asked for the boss and got a rat.",
  "meaning": "Keep the camera or attacks oriented toward a selected enemy.",
  "tags": "",
  "key": "lock-on-targeting",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Collision detection",
  "how": "kuh-LIH-zhuhn dih-TEHK-shuhn",
  "joke": "The wall filed a complaint.",
  "meaning": "Determine when objects overlap or touch to drive physical responses.",
  "tags": "",
  "key": "collision-detection",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Continuous collision detection",
  "how": "kuhn-TIHN-yoo-uhs kuh-LIH-zhuhn dih-TEHK-shuhn",
  "joke": "The bullet finally saw the door.",
  "meaning": "Check the path between simulation steps so fast objects cannot skip thin obstacles.",
  "tags": "",
  "key": "continuous-collision-detection",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Pathfinding",
  "how": "PATH-fyn-dihng",
  "joke": "The guard discovered the stairs.",
  "meaning": "Compute a traversable route between two positions.",
  "tags": "",
  "key": "pathfinding",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Navigation mesh",
  "how": "NA-vuh-GAY-shuhn MEHSH",
  "joke": "The floor comes with directions.",
  "meaning": "Describe walkable surfaces with connected polygons for route planning.",
  "tags": "",
  "key": "navigation-mesh",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Behavior tree",
  "how": "bih-HAYV-yer TREE",
  "joke": "See player. Scream. Get stuck.",
  "meaning": "Organize decisions into branching tasks and conditions for game characters.",
  "tags": "",
  "key": "behavior-tree",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Aggro radius",
  "how": "A-groh RAY-dee-uhs",
  "joke": "The crab took that personally.",
  "meaning": "Set how close a player can get before an enemy notices them.",
  "tags": "",
  "key": "aggro-radius",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Rollback netcode",
  "how": "ROHL-bak NEHT-kohd",
  "joke": "Your victory has been revised.",
  "meaning": "Predict inputs, then rewind and resimulate when late remote inputs disagree.",
  "tags": "",
  "key": "rollback-netcode",
  "topic": "Combat & movement"
 },
 {
  "cat": "Games",
  "word": "Fixed timestep",
  "how": "FIHKST TYM-stehp",
  "joke": "Gravity stopped depending on my graphics card.",
  "meaning": "Advance physics in constant time increments regardless of display rate.",
  "tags": "",
  "key": "fixed-timestep",
  "topic": "Combat & movement"
 },
 {
  "cat": "Animation",
  "word": "Key poses",
  "how": "KEE POH-zuhz",
  "joke": "Three pictures explain the accident.",
  "meaning": "Establish the most important silhouettes and moments before filling gaps.",
  "tags": "",
  "key": "key-poses",
  "topic": "Timing & posing"
 },
 {
  "cat": "Animation",
  "word": "Inbetweening",
  "how": "ihn-bih-TWEE-nihng",
  "joke": "The elbow took the scenic route.",
  "meaning": "Draw or generate the poses between two keys.",
  "tags": "",
  "key": "inbetweening",
  "topic": "Timing & posing"
 },
 {
  "cat": "Animation",
  "word": "Onion skinning",
  "how": "UHN-yuhn SKIH-nihng",
  "joke": "Ghosts on the payroll.",
  "meaning": "Overlay nearby frames as guides for the current pose.",
  "tags": "",
  "key": "onion-skinning",
  "topic": "Timing & posing"
 },
 {
  "cat": "Animation",
  "word": "Spacing",
  "how": "SPAY-sihng",
  "joke": "Same clock, different panic.",
  "meaning": "Control movement speed by changing the distance traveled between frames.",
  "tags": "",
  "key": "spacing",
  "topic": "Timing & posing"
 },
 {
  "cat": "Animation",
  "word": "Arcs",
  "how": "AHRKS",
  "joke": "The wrist stopped using graph paper.",
  "meaning": "Guide motion along curved paths to suggest natural joint movement.",
  "tags": "",
  "key": "arcs",
  "topic": "Timing & posing"
 },
 {
  "cat": "Animation",
  "word": "Pose to pose",
  "how": "POHZ TOO POHZ",
  "joke": "The landing was booked in advance.",
  "meaning": "Plan major poses first and connect them afterward.",
  "tags": "",
  "key": "pose-to-pose",
  "topic": "Timing & posing"
 },
 {
  "cat": "Animation",
  "word": "Straight ahead animation",
  "how": "STRAYT uh-HEHD a-nuh-MAY-shuhn",
  "joke": "Nobody knows how this horse ends.",
  "meaning": "Create each frame in order as the action develops.",
  "tags": "",
  "key": "straight-ahead-animation",
  "topic": "Timing & posing"
 },
 {
  "cat": "Animation",
  "word": "Weight painting",
  "how": "WAYT PAYN-tihng",
  "joke": "The elbow no longer owns the ear.",
  "meaning": "Assign how strongly each bone influences each mesh vertex.",
  "tags": "",
  "key": "weight-painting",
  "topic": "Timing & posing"
 },
 {
  "cat": "Animation",
  "word": "Forward kinematics",
  "how": "FAWR-werd kih-nuh-MA-tihks",
  "joke": "Start at the shoulder and hope.",
  "meaning": "Rotate joints down a chain to position the end of a limb.",
  "tags": "",
  "key": "forward-kinematics",
  "topic": "Timing & posing"
 },
 {
  "cat": "Animation",
  "word": "Loop blending",
  "how": "LOOP BLEHN-dihng",
  "joke": "Day 42 of the same walk.",
  "meaning": "Smooth the boundary between the end and start of a repeated action.",
  "tags": "",
  "key": "loop-blending",
  "topic": "Timing & posing"
 },
 {
  "cat": "SaaS",
  "word": "Activation rate",
  "how": "ak-tuh-VAY-shuhn RAYT",
  "joke": "Account created. Now for the hard part.",
  "meaning": "Measure the share of new users who reach a meaningful first success.",
  "tags": "",
  "key": "activation-rate",
  "topic": "Onboarding & retention"
 },
 {
  "cat": "SaaS",
  "word": "Time to value",
  "how": "TYM TOO VAL-yoo",
  "joke": "Fourteen steps until the good part.",
  "meaning": "Measure how long it takes a customer to get a useful result.",
  "tags": "",
  "key": "time-to-value",
  "topic": "Onboarding & retention"
 },
 {
  "cat": "SaaS",
  "word": "Product-led growth",
  "how": "PRAH-duhkt LEHD GROHTH",
  "joke": "The free trial got promoted to sales.",
  "meaning": "Use the product experience to drive acquisition, conversion and expansion.",
  "tags": "",
  "key": "product-led-growth",
  "topic": "Onboarding & retention"
 },
 {
  "cat": "SaaS",
  "word": "Trial conversion",
  "how": "TRY-uhl kuhn-VER-zhuhn",
  "joke": "They found the credit card.",
  "meaning": "Track how many trial users become paying customers.",
  "tags": "",
  "key": "trial-conversion",
  "topic": "Onboarding & retention"
 },
 {
  "cat": "SaaS",
  "word": "Churn rate",
  "how": "CHERN RAYT",
  "joke": "The spreadsheet has a leak.",
  "meaning": "Measure the fraction of an initial customer or revenue base lost in a period.",
  "tags": "",
  "key": "churn-rate",
  "topic": "Onboarding & retention"
 },
 {
  "cat": "SaaS",
  "word": "Net revenue retention",
  "how": "NEHT REH-vuh-noo ree-TEHN-shuhn",
  "joke": "One customer bought the entire menu.",
  "meaning": "Compare recurring revenue from an existing cohort after churn, downgrades and expansion to its starting value.",
  "tags": "",
  "key": "net-revenue-retention",
  "topic": "Onboarding & retention"
 },
 {
  "cat": "SaaS",
  "word": "Seat expansion",
  "how": "SEET ihk-SPAN-shuhn",
  "joke": "Welcome aboard, invoice number seven.",
  "meaning": "Increase revenue as an existing customer adds paid users.",
  "tags": "",
  "key": "seat-expansion",
  "topic": "Onboarding & retention"
 },
 {
  "cat": "SaaS",
  "word": "Usage-based pricing",
  "how": "YOO-suhj BAYST PRY-sihng",
  "joke": "That loop has a billing address.",
  "meaning": "Charge according to measured consumption rather than a fixed subscription alone.",
  "tags": "",
  "key": "usage-based-pricing",
  "topic": "Onboarding & retention"
 },
 {
  "cat": "SaaS",
  "word": "Proration",
  "how": "proh-RAY-shuhn",
  "joke": "Tuesday costs extra.",
  "meaning": "Adjust a charge for the fraction of a billing period used.",
  "tags": "",
  "key": "proration",
  "topic": "Onboarding & retention"
 },
 {
  "cat": "SaaS",
  "word": "Dunning",
  "how": "DUH-nihng",
  "joke": "Your card is ghosting us.",
  "meaning": "Retry failed payments and contact customers to recover overdue balances.",
  "tags": "",
  "key": "dunning",
  "topic": "Onboarding & retention"
 },
 {
  "cat": "SaaS",
  "word": "Entitlements",
  "how": "ehn-TY-tuhl-muhnts",
  "joke": "The button is on a different plan.",
  "meaning": "Decide which features and limits a customer’s plan unlocks.",
  "tags": "",
  "key": "entitlements",
  "topic": "Onboarding & retention"
 },
 {
  "cat": "SaaS",
  "word": "Rate limiting",
  "how": "RAYT LIH-muh-tihng",
  "joke": "Let the server finish chewing.",
  "meaning": "Cap requests per client over a time window.",
  "tags": "",
  "key": "rate-limiting",
  "topic": "APIs & reliability"
 },
 {
  "cat": "SaaS",
  "word": "Cursor pagination",
  "how": "KER-ser pa-juh-NAY-shuhn",
  "joke": "A bookmark for an endless table.",
  "meaning": "Use a continuation token to fetch the next slice of results.",
  "tags": "",
  "key": "cursor-pagination",
  "topic": "APIs & reliability"
 },
 {
  "cat": "SaaS",
  "word": "Backpressure",
  "how": "BAK-preh-sher",
  "joke": "The queue asked for a minute.",
  "meaning": "Slow producers when downstream consumers cannot keep up.",
  "tags": "",
  "key": "backpressure",
  "topic": "APIs & reliability"
 },
 {
  "cat": "SaaS",
  "word": "Circuit breaker",
  "how": "SER-kuht BRAY-ker",
  "joke": "The retry button went on strike.",
  "meaning": "Temporarily stop calling a failing dependency so it can recover.",
  "tags": "",
  "key": "circuit-breaker",
  "topic": "APIs & reliability"
 },
 {
  "cat": "SaaS",
  "word": "Dead-letter queue",
  "how": "DEHD LEH-ter KYOO",
  "joke": "Email for haunted jobs.",
  "meaning": "Store messages that repeatedly fail processing for investigation.",
  "tags": "",
  "key": "dead-letter-queue",
  "topic": "APIs & reliability"
 },
 {
  "cat": "SaaS",
  "word": "Cache invalidation",
  "how": "KASH ihn-va-luh-DAY-shuhn",
  "joke": "My old avatar is immortal.",
  "meaning": "Discard or mark stored results stale when their source changes.",
  "tags": "",
  "key": "cache-invalidation",
  "topic": "APIs & reliability"
 },
 {
  "cat": "SaaS",
  "word": "Optimistic locking",
  "how": "ahp-tuh-MIH-stihk LAH-kihng",
  "joke": "Somebody else saved first.",
  "meaning": "Check a record version on write to catch concurrent edits.",
  "tags": "",
  "key": "optimistic-locking",
  "topic": "APIs & reliability"
 },
 {
  "cat": "SaaS",
  "word": "Schema migration",
  "how": "SKEE-muh my-GRAY-shuhn",
  "joke": "Move a wall during dinner.",
  "meaning": "Change stored data structures while keeping the application compatible.",
  "tags": "",
  "key": "schema-migration",
  "topic": "APIs & reliability"
 },
 {
  "cat": "SaaS",
  "word": "Canary release",
  "how": "kuh-NEHR-ee ree-LEES",
  "joke": "The intern opened the dashboard.",
  "meaning": "Expose a new version to a small group before expanding it.",
  "tags": "",
  "key": "canary-release",
  "topic": "APIs & reliability"
 },
 {
  "cat": "SaaS",
  "word": "Progressive rollout",
  "how": "pruh-GREH-sihv ROH-lowt",
  "joke": "Five percent of users meet the future.",
  "meaning": "Increase exposure in stages while watching health signals.",
  "tags": "",
  "key": "progressive-rollout",
  "topic": "APIs & reliability"
 },
 {
  "cat": "SaaS",
  "word": "Service degradation",
  "how": "SER-vuhs deh-gruh-DAY-shuhn",
  "joke": "Search is down. Please enjoy alphabetical order.",
  "meaning": "Keep essential features working when part of the system fails.",
  "tags": "",
  "key": "service-degradation",
  "topic": "APIs & reliability"
 },
 {
  "cat": "SaaS",
  "word": "Instrumentation",
  "how": "ihn-struh-mehn-TAY-shuhn",
  "joke": "We can finally count the screaming.",
  "meaning": "Record events and measurements to understand behavior in production.",
  "tags": "",
  "key": "instrumentation",
  "topic": "APIs & reliability"
 },
 {
  "cat": "VC",
  "word": "ARR",
  "how": "AY AHR AHR",
  "joke": "Multiply the good month by twelve, apparently.",
  "meaning": "Annual recurring revenue expresses recurring subscriptions at a yearly rate.",
  "tags": "",
  "key": "arr",
  "topic": "Fundraising & unit economics"
 },
 {
  "cat": "VC",
  "word": "MRR",
  "how": "EHM AHR AHR",
  "joke": "The rent has a rival.",
  "meaning": "Monthly recurring revenue tracks normalized recurring subscription income per month.",
  "tags": "",
  "key": "mrr",
  "topic": "Fundraising & unit economics"
 },
 {
  "cat": "VC",
  "word": "CAC",
  "how": "SEE AY SEE",
  "joke": "That free sticker cost four hundred dollars.",
  "meaning": "Customer acquisition cost divides acquisition spending by new customers gained.",
  "tags": "",
  "key": "cac",
  "topic": "Fundraising & unit economics"
 },
 {
  "cat": "VC",
  "word": "LTV",
  "how": "EHL TEE VEE",
  "joke": "We have known him for eleven minutes.",
  "meaning": "Lifetime value estimates what one customer contributes over the relationship.",
  "tags": "",
  "key": "ltv",
  "topic": "Fundraising & unit economics"
 },
 {
  "cat": "VC",
  "word": "Burn rate",
  "how": "BERN RAYT",
  "joke": "The office has a flame counter.",
  "meaning": "Measure how quickly a company spends its cash reserves.",
  "tags": "",
  "key": "burn-rate",
  "topic": "Fundraising & unit economics"
 },
 {
  "cat": "VC",
  "word": "Runway",
  "how": "RUHN-way",
  "joke": "Seven months or one offsite.",
  "meaning": "Estimate how long available cash lasts at the current net burn rate.",
  "tags": "",
  "key": "runway",
  "topic": "Fundraising & unit economics"
 },
 {
  "cat": "VC",
  "word": "Gross margin",
  "how": "GROHS MAHR-juhn",
  "joke": "The GPU has eaten our profits.",
  "meaning": "Express revenue left after direct costs as a share of revenue.",
  "tags": "",
  "key": "gross-margin",
  "topic": "Fundraising & unit economics"
 },
 {
  "cat": "VC",
  "word": "Payback period",
  "how": "PAY-bak PIH-ree-uhd",
  "joke": "The sticker finally paid for itself.",
  "meaning": "Measure how long customer gross profit takes to cover acquisition costs.",
  "tags": "",
  "key": "payback-period",
  "topic": "Fundraising & unit economics"
 },
 {
  "cat": "VC",
  "word": "TAM",
  "how": "TEE AY EHM",
  "joke": "Everyone with a pulse and a browser.",
  "meaning": "Total addressable market estimates demand if you served the entire relevant market.",
  "tags": "",
  "key": "tam",
  "topic": "Fundraising & unit economics"
 },
 {
  "cat": "VC",
  "word": "SAM",
  "how": "EHS AY EHM",
  "joke": "Fine, only the ones with internet.",
  "meaning": "Serviceable available market narrows demand to customers the product can serve.",
  "tags": "",
  "key": "sam",
  "topic": "Fundraising & unit economics"
 },
 {
  "cat": "VC",
  "word": "SOM",
  "how": "EHS OH EHM",
  "joke": "It’s Dave.",
  "meaning": "Serviceable obtainable market estimates the portion you can realistically win.",
  "tags": "",
  "key": "som",
  "topic": "Fundraising & unit economics"
 },
 {
  "cat": "VC",
  "word": "SAFE",
  "how": "SAYF",
  "joke": "The cap table has a surprise guest.",
  "meaning": "A simple agreement for future equity typically converts investment into shares at a later financing.",
  "tags": "",
  "key": "safe",
  "topic": "Fundraising"
 },
 {
  "cat": "VC",
  "word": "Valuation cap",
  "how": "val-yoo-AY-shuhn KAP",
  "joke": "A ceiling for tomorrow’s math.",
  "meaning": "Limit the valuation used to calculate an investor’s conversion price.",
  "tags": "",
  "key": "valuation-cap",
  "topic": "Fundraising"
 },
 {
  "cat": "VC",
  "word": "Dilution",
  "how": "dy-LOO-shuhn",
  "joke": "Same slice count, much bigger pizza.",
  "meaning": "Issuing more shares reduces existing holders’ percentage ownership unless they participate proportionally.",
  "tags": "",
  "key": "dilution",
  "topic": "Fundraising"
 },
 {
  "cat": "VC",
  "word": "Liquidation preference",
  "how": "lihk-wih-DAY-shuhn PREH-fer-uhns",
  "joke": "Somebody called dibs on the exit.",
  "meaning": "Set who gets paid first and how much in a qualifying exit.",
  "tags": "",
  "key": "liquidation-preference",
  "topic": "Fundraising"
 },
 {
  "cat": "VC",
  "word": "Pro rata rights",
  "how": "PROH RA-tuh RYTS",
  "joke": "Save me a seat at the next table.",
  "meaning": "Allow an investor to buy enough in a later round to maintain their ownership share.",
  "tags": "",
  "key": "pro-rata-rights",
  "topic": "Fundraising"
 },
 {
  "cat": "VC",
  "word": "Bridge round",
  "how": "BRIHJ ROWND",
  "joke": "The runway needed an extension.",
  "meaning": "Raise interim financing before a larger round or milestone.",
  "tags": "",
  "key": "bridge-round",
  "topic": "Fundraising"
 },
 {
  "cat": "VC",
  "word": "Down round",
  "how": "DOWN ROWND",
  "joke": "The graph is upside down.",
  "meaning": "Raise funding at a lower valuation than the previous round.",
  "tags": "",
  "key": "down-round",
  "topic": "Fundraising"
 },
 {
  "cat": "VC",
  "word": "Cap table",
  "how": "KAP TAY-buhl",
  "joke": "The group project receipt.",
  "meaning": "Track who owns which shares, options and other equity interests.",
  "tags": "",
  "key": "cap-table",
  "topic": "Fundraising"
 },
 {
  "cat": "VC",
  "word": "Network effects",
  "how": "NEH-twerk ih-FEHKTS",
  "joke": "A phone needs a second phone.",
  "meaning": "Make a product more valuable to users as more people participate.",
  "tags": "",
  "key": "network-effects",
  "topic": "Fundraising & unit economics"
 },
 {
  "cat": "Enterprise",
  "word": "SAML assertion",
  "how": "SAM-uhl uh-SER-shuhn",
  "joke": "A permission slip wearing a tie.",
  "meaning": "Carry signed identity and attribute statements from an identity provider to a service.",
  "tags": "",
  "key": "saml-assertion",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "Identity federation",
  "how": "eye-DEHN-tih-tee feh-der-AY-shuhn",
  "joke": "My badge works next door.",
  "meaning": "Establish trust across separate identity systems so users can cross organizational boundaries.",
  "tags": "",
  "key": "identity-federation",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "Conditional access",
  "how": "kuhn-DIH-shuh-nuhl AK-sehs",
  "joke": "The laptop needs a character reference.",
  "meaning": "Evaluate conditions like device status and sign-in risk before allowing access.",
  "tags": "",
  "key": "conditional-access",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "Privileged access management",
  "how": "PRIHV-luhjd AK-sehs MA-nuhj-muhnt",
  "joke": "Admin is a rental.",
  "meaning": "Control, limit and audit elevated permissions.",
  "tags": "",
  "key": "privileged-access-management",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "Just-in-time access",
  "how": "JUHST ihn TYM AK-sehs",
  "joke": "Your crown expires at lunch.",
  "meaning": "Grant elevated privileges only for a defined task and time window.",
  "tags": "",
  "key": "just-in-time-access",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "Directory synchronization",
  "how": "der-EHK-ter-ee sihng-kruh-nuh-ZAY-shuhn",
  "joke": "Someone moved departments again.",
  "meaning": "Keep users and groups aligned across identity stores.",
  "tags": "",
  "key": "directory-synchronization",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "Service account",
  "how": "SER-vuhs uh-KOWNT",
  "joke": "The nightly job has an employee number.",
  "meaning": "Give a workload its own identity and limited permissions.",
  "tags": "",
  "key": "service-account",
  "topic": "Identity & access"
 },
 {
  "cat": "Enterprise",
  "word": "Data lineage",
  "how": "DAY-tuh LIH-nee-uhj",
  "joke": "Who raised this spreadsheet?",
  "meaning": "Track where data came from and how it changed.",
  "tags": "",
  "key": "data-lineage",
  "topic": "Data & integration"
 },
 {
  "cat": "Enterprise",
  "word": "Data classification",
  "how": "DAY-tuh kla-suh-fuh-KAY-shuhn",
  "joke": "The lunch menu is now confidential.",
  "meaning": "Label data by sensitivity or business use to determine handling rules.",
  "tags": "",
  "key": "data-classification",
  "topic": "Data & integration"
 },
 {
  "cat": "Enterprise",
  "word": "Legal hold",
  "how": "LEE-guhl HOHLD",
  "joke": "The recycle bin has a lawyer.",
  "meaning": "Suspend routine deletion of information relevant to a legal matter.",
  "tags": "",
  "key": "legal-hold",
  "topic": "Governance & operations"
 },
 {
  "cat": "Enterprise",
  "word": "Audit trail",
  "how": "AW-diht TRAYL",
  "joke": "We know who renamed production.",
  "meaning": "Keep a chronological record of actions and changes for later review.",
  "tags": "",
  "key": "audit-trail",
  "topic": "Governance & operations"
 },
 {
  "cat": "Enterprise",
  "word": "Change advisory board",
  "how": "CHAYNJ ad-VY-zer-ee BAWRD",
  "joke": "Seven calendars decide the fate of a checkbox.",
  "meaning": "Review proposed service changes for business risk and readiness.",
  "tags": "",
  "key": "change-advisory-board",
  "topic": "Governance & operations"
 },
 {
  "cat": "Enterprise",
  "word": "Maintenance window",
  "how": "MAYN-tuh-nuhns WIHN-doh",
  "joke": "The server has a bedtime.",
  "meaning": "Reserve a time period for potentially disruptive work.",
  "tags": "",
  "key": "maintenance-window",
  "topic": "Reliability"
 },
 {
  "cat": "Enterprise",
  "word": "Failover",
  "how": "FAY-loh-ver",
  "joke": "Backup singer takes the mic.",
  "meaning": "Switch service to a standby component after a fault.",
  "tags": "",
  "key": "failover",
  "topic": "Reliability"
 },
 {
  "cat": "Enterprise",
  "word": "Active-active",
  "how": "AK-tihv AK-tihv",
  "joke": "Two kitchens, one menu.",
  "meaning": "Have multiple live instances handle traffic at the same time.",
  "tags": "",
  "key": "active-active",
  "topic": "Reliability"
 },
 {
  "cat": "Enterprise",
  "word": "Active-passive",
  "how": "AK-tihv PA-sihv",
  "joke": "One server is an understudy.",
  "meaning": "Maintain a standby system ready to take over from the primary.",
  "tags": "",
  "key": "active-passive",
  "topic": "Reliability"
 },
 {
  "cat": "Enterprise",
  "word": "Point-in-time recovery",
  "how": "POYNT ihn TYM rih-KUHV-ree",
  "joke": "Take me to one second before that query.",
  "meaning": "Restore data to a chosen instant using backups and recorded changes.",
  "tags": "",
  "key": "point-in-time-recovery",
  "topic": "Reliability"
 },
 {
  "cat": "Enterprise",
  "word": "Disaster recovery drill",
  "how": "dih-ZA-ster rih-KUHV-ree DRIHL",
  "joke": "The fire drill has a database.",
  "meaning": "Practice restoring operations and measure the result against recovery targets.",
  "tags": "",
  "key": "disaster-recovery-drill",
  "topic": "Reliability"
 },
 {
  "cat": "Enterprise",
  "word": "Data warehouse",
  "how": "DAY-tuh WEHR-hows",
  "joke": "All the spreadsheets moved into a hangar.",
  "meaning": "Integrate historical data into a store built for analytics.",
  "tags": "",
  "key": "data-warehouse",
  "topic": "Data & integration"
 },
 {
  "cat": "Enterprise",
  "word": "Data lake",
  "how": "DAY-tuh LAYK",
  "joke": "Please label your fish.",
  "meaning": "Keep large amounts of data in a range of formats for later use.",
  "tags": "",
  "key": "data-lake",
  "topic": "Data & integration"
 },
 {
  "cat": "Enterprise",
  "word": "Master data",
  "how": "MA-ster DAY-tuh",
  "joke": "We found six versions of Dave.",
  "meaning": "Maintain shared core entities such as products, suppliers and customers.",
  "tags": "",
  "key": "master-data",
  "topic": "Data & integration"
 },
 {
  "cat": "Enterprise",
  "word": "Vendor lock-in",
  "how": "VEHN-der LAHK ihn",
  "joke": "The export button opens a sales call.",
  "meaning": "Depend on proprietary services or formats that make switching costly.",
  "tags": "",
  "key": "vendor-lock-in",
  "topic": "Governance & operations"
 },
 {
  "cat": "Writing",
  "word": "Vibe coding",
  "how": "VYB KOH-dihng",
  "joke": "The compiler failed the vibe check.",
  "meaning": "Describe software to an AI and iterate by trying what it produces.",
  "tags": "",
  "key": "vibe-coding",
  "topic": "Prompt writing"
 },
 {
  "cat": "Writing",
  "word": "Prompt",
  "how": "PRAHMPT",
  "joke": "Make it good. No bugs. Thanks.",
  "meaning": "Give a model instructions, context or examples to guide its response.",
  "tags": "",
  "key": "prompt",
  "topic": "Prompt writing"
 },
 {
  "cat": "Writing",
  "word": "Coding agent",
  "how": "KOH-dihng AY-juhnt",
  "joke": "Someone has to read the error message.",
  "meaning": "Use a model with tools to edit code, run checks and iterate on a task.",
  "tags": "",
  "key": "coding-agent",
  "topic": "Prompt writing"
 },
 {
  "cat": "Writing",
  "word": "Acceptance criteria",
  "how": "ak-SEHP-tuhns kry-TIH-ree-uh",
  "joke": "It works on my machine was rejected.",
  "meaning": "Describe observable conditions that must hold for work to count as finished.",
  "tags": "",
  "key": "acceptance-criteria",
  "topic": "Prompt writing"
 },
 {
  "cat": "Software",
  "word": "Git",
  "how": "GIT",
  "joke": "Yes, chat. The Git thing.",
  "meaning": "A version control tool that tracks project history and helps people combine changes. Hard G, rhymes with bit.",
  "key": "git",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "GitHub",
  "how": "GIT-hub",
  "joke": "Git lives on your machine. GitHub is where people see your commit messages.",
  "meaning": "A website for hosting Git repositories, reviewing changes and collaborating on projects.",
  "key": "github",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Repository",
  "how": "rih-PAH-zih-tor-ee",
  "joke": "A folder that remembers what you did.",
  "meaning": "A project’s tracked files and history, usually called a repo.",
  "key": "repository",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Clone",
  "how": "KLOHN",
  "joke": "Now there are two of them.",
  "meaning": "Make a local copy of a repository so you can work on it.",
  "key": "clone",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Branch",
  "how": "BRANCH",
  "joke": "I’ll be back in five minutes, said the branch in 2019.",
  "meaning": "A named line of work where you can make changes independently. The main branch is often called main.",
  "key": "branch",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Git status",
  "how": "git STAT-uhs",
  "joke": "Read this before announcing that Git deleted everything.",
  "meaning": "See which branch you’re on and which files are changed, staged or untracked.",
  "key": "git-status",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Diff",
  "how": "DIF",
  "joke": "One typo fixed. Why is the whole file green?",
  "meaning": "A comparison showing what changed between two versions. Plain git diff shows unstaged edits to tracked files.",
  "key": "diff",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Git add",
  "how": "git AD",
  "joke": "Put it in the cart.",
  "meaning": "Stage the current changes you want in your next commit. Later edits need staging again.",
  "key": "git-add",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Commit",
  "how": "kuh-MIT",
  "joke": "The message says “final fix.” The next one says “actually.”",
  "meaning": "Record the staged snapshot and a message in your local history. You can push it later.",
  "key": "commit",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Push",
  "how": "PUSH",
  "joke": "Everyone can see “actually” now.",
  "meaning": "Send your local commits to a remote repository so others can get them.",
  "key": "push",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Pull request",
  "how": "PULL rih-KWEST",
  "joke": "Tiny change. 84 files. Take your time.",
  "meaning": "Propose merging changes from one branch into another. A PR gives people a place to review the diff.",
  "key": "pull-request",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Code review",
  "how": "KOHD rih-VYOO",
  "joke": "Looks good to me, says the author’s second account.",
  "meaning": "Read a proposed change to catch mistakes and check whether the next person can understand it.",
  "key": "code-review",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Merge",
  "how": "MERJ",
  "joke": "The branches are moving in together.",
  "meaning": "Bring changes from another branch into the current one, combining their histories.",
  "key": "merge",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Merge conflict",
  "how": "MERJ KAHN-flikt",
  "joke": "Two people fixed the same typo differently.",
  "meaning": "Git can’t reconcile competing edits automatically. Choose the intended result and mark it resolved.",
  "key": "merge-conflict",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Remote",
  "how": "rih-MOHT",
  "joke": "Where the code goes when you hit push.",
  "meaning": "A named connection to another repository. Git usually calls the one you cloned from origin.",
  "key": "remote",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Fetch",
  "how": "FECH",
  "joke": "Read the group chat without replying.",
  "meaning": "Download changes from a remote while leaving your current branch alone.",
  "key": "fetch",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Pull",
  "how": "PULL",
  "joke": "The group chat has entered your living room.",
  "meaning": "Fetch changes and integrate them into your current branch, for example by merging or rebasing.",
  "key": "pull",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Fork",
  "how": "FORK",
  "joke": "I can fix this. New project created.",
  "meaning": "Make your own linked copy of someone’s repository on a hosting service so you can develop it independently.",
  "key": "fork",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Stash",
  "how": "STASH",
  "joke": "A drawer full of half a login page.",
  "meaning": "Set local changes aside temporarily so you can switch tasks and bring them back later.",
  "key": "stash",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Rebase",
  "how": "ree-BAYS",
  "joke": "The same decisions, now with a revised timeline.",
  "meaning": "Replay commits on a different starting point. The replayed commits get new identities.",
  "key": "rebase",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Cherry-pick",
  "how": "CHEH-ree PIK",
  "joke": "I’ll take the fix. You can keep the redesign.",
  "meaning": "Apply the change from one particular commit to your current branch.",
  "key": "cherry-pick",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Squash",
  "how": "SKWAHSH",
  "joke": "We lost fourteen chapters of “why is this still red.”",
  "meaning": "Combine multiple commits into one before sharing or merging them.",
  "key": "squash",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Revert",
  "how": "rih-VERT",
  "joke": "An apology with a timestamp.",
  "meaning": "Create a new commit that undoes the changes from an earlier one.",
  "key": "revert",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Git blame",
  "how": "git BLAYM",
  "joke": "Oh. It was me.",
  "meaning": "See which commit last changed each line of a file. Useful for finding the context behind an odd decision.",
  "key": "git-blame",
  "topic": "Git"
 },
 {
  "cat": "Software",
  "word": "Terminal",
  "how": "TER-mih-nuhl",
  "joke": "Black rectangle. Incredible power. No tutorial.",
  "meaning": "A text window where you can run commands and see their output.",
  "key": "terminal",
  "topic": "Terminal & tools"
 },
 {
  "cat": "Software",
  "word": "Shell",
  "how": "SHEL",
  "joke": "The little guy inside the rectangle.",
  "meaning": "The program that reads your commands and runs them. Bash and Zsh are shells.",
  "key": "shell",
  "topic": "Terminal & tools"
 },
 {
  "cat": "Software",
  "word": "CLI",
  "how": "see el EYE",
  "joke": "Buttons, but you have to spell them.",
  "meaning": "A command-line interface lets you control a tool by typing commands and options.",
  "key": "cli",
  "topic": "Terminal & tools"
 },
 {
  "cat": "Software",
  "word": "Working directory",
  "how": "WER-king dih-REK-tuh-ree",
  "joke": "Right command. Wrong universe.",
  "meaning": "The folder a command uses as its starting point for relative paths.",
  "key": "working-directory",
  "topic": "Terminal & tools"
 },
 {
  "cat": "Software",
  "word": "Environment variable",
  "how": "en-VY-ruhn-muhnt VAIR-ee-uh-buhl",
  "joke": "It works on my machine because my machine knows something.",
  "meaning": "A named setting a process can read from its environment, such as the port to listen on.",
  "key": "environment-variable",
  "topic": "Terminal & tools"
 },
 {
  "cat": "Software",
  "word": "Dependency",
  "how": "dih-PEN-duhn-see",
  "joke": "We installed a calendar. It brought 412 friends.",
  "meaning": "A library or other component your software needs to work.",
  "key": "dependency",
  "topic": "Terminal & tools"
 },
 {
  "cat": "Software",
  "word": "Package manager",
  "how": "PAK-ij MAN-ih-jer",
  "joke": "Somebody has to seat the 412 friends.",
  "meaning": "A tool that installs and updates packages and resolves what they depend on.",
  "key": "package-manager",
  "topic": "Terminal & tools"
 },
 {
  "cat": "Software",
  "word": "Lockfile",
  "how": "LOK-fyle",
  "joke": "The guest list is final.",
  "meaning": "A record of the dependency versions selected for a project so another install can reproduce them.",
  "key": "lockfile",
  "topic": "Terminal & tools"
 },
 {
  "cat": "Software",
  "word": "Variable",
  "how": "VAIR-ee-uh-buhl",
  "joke": "We named it temp in March.",
  "meaning": "A name you use to refer to a value in your program.",
  "key": "variable",
  "topic": "Code & architecture"
 },
 {
  "cat": "Software",
  "word": "Function",
  "how": "FUNGK-shuhn",
  "joke": "It has one job. It is 900 lines long.",
  "meaning": "A reusable piece of code you call to perform a task, often with inputs and a return value.",
  "key": "function",
  "topic": "Code & architecture"
 },
 {
  "cat": "Software",
  "word": "API",
  "how": "ay pee EYE",
  "joke": "You order from the menu. The kitchen is on fire privately.",
  "meaning": "An application programming interface defines how one piece of software can ask another to do something.",
  "key": "api",
  "topic": "Code & architecture"
 },
 {
  "cat": "Software",
  "word": "Endpoint",
  "how": "END-poynt",
  "joke": "The address of the button behind the button.",
  "meaning": "A specific place to call an API, such as the route for fetching a user’s profile.",
  "key": "endpoint",
  "topic": "Code & architecture"
 },
 {
  "cat": "Software",
  "word": "Frontend",
  "how": "FRUNT-end",
  "joke": "The button is purple now.",
  "meaning": "The part of an app people see and interact with, often running in their browser.",
  "key": "frontend",
  "topic": "Code & architecture"
 },
 {
  "cat": "Software",
  "word": "Backend",
  "how": "BAK-end",
  "joke": "The purple button still does nothing.",
  "meaning": "The part behind the interface that handles business rules, data and requests.",
  "key": "backend",
  "topic": "Code & architecture"
 },
 {
  "cat": "Software",
  "word": "Database",
  "how": "DAY-tuh-bays",
  "joke": "The spreadsheet hired a bouncer.",
  "meaning": "An organized collection of data you can store, query and update.",
  "key": "database",
  "topic": "Code & architecture"
 },
 {
  "cat": "Software",
  "word": "Refactoring",
  "how": "ree-FAK-ter-ing",
  "joke": "I cleaned my room. Everything is in a different drawer.",
  "meaning": "Change how code is organized while keeping its observable behavior the same.",
  "key": "refactoring",
  "topic": "Code & architecture"
 },
 {
  "cat": "Software",
  "word": "Technical debt",
  "how": "TEK-nih-kuhl DET",
  "joke": "Remember temp? It runs payroll.",
  "meaning": "The extra work future changes cost because of earlier design or implementation choices.",
  "key": "technical-debt",
  "topic": "Code & architecture"
 },
 {
  "cat": "Software",
  "word": "Bug",
  "how": "BUG",
  "joke": "That’s a feature with a witness.",
  "meaning": "A defect that makes software behave differently from what was intended.",
  "key": "bug",
  "topic": "Debugging"
 },
 {
  "cat": "Software",
  "word": "Reproduction steps",
  "how": "ree-pruh-DUK-shuhn STEPS",
  "joke": "“It broke” was a strong opening.",
  "meaning": "The precise sequence someone else can follow to trigger the same problem.",
  "key": "reproduction-steps",
  "topic": "Debugging"
 },
 {
  "cat": "Software",
  "word": "Stack trace",
  "how": "STAK TRAYS",
  "joke": "Credits for the crash.",
  "meaning": "A list of the calls that led to a particular point in the program, often an error.",
  "key": "stack-trace",
  "topic": "Debugging"
 },
 {
  "cat": "Software",
  "word": "Breakpoint",
  "how": "BRAYK-poynt",
  "joke": "Freeze. What is temp right now?",
  "meaning": "Tell a debugger to pause at a chosen line so you can inspect the program’s state.",
  "key": "breakpoint",
  "topic": "Debugging"
 },
 {
  "cat": "Software",
  "word": "Race condition",
  "how": "RAYS kuhn-DISH-uhn",
  "joke": "It works whenever I slow down to look at it.",
  "meaning": "A timing bug where the result depends on which operation gets there first.",
  "key": "race-condition",
  "topic": "Debugging"
 },
 {
  "cat": "Software",
  "word": "Memory leak",
  "how": "MEM-uh-ree LEEK",
  "joke": "One tab has eaten the laptop.",
  "meaning": "The program keeps holding memory it no longer needs, often using more and more over time.",
  "key": "memory-leak",
  "topic": "Debugging"
 },
 {
  "cat": "Software",
  "word": "Off-by-one error",
  "how": "off by WUN AIR-er",
  "joke": "There are two hard problems. Naming, caching, and this.",
  "meaning": "A loop or boundary includes one item too many or too few.",
  "key": "off-by-one-error",
  "topic": "Debugging"
 },
 {
  "cat": "Software",
  "word": "Unit test",
  "how": "YOO-nit TEST",
  "joke": "The door handle works perfectly in a vacuum.",
  "meaning": "Check one small piece of behavior in isolation.",
  "key": "unit-test",
  "topic": "Testing"
 },
 {
  "cat": "Software",
  "word": "Integration test",
  "how": "in-tuh-GRAY-shuhn TEST",
  "joke": "The handle is on the wrong side of the door.",
  "meaning": "Check that multiple parts work together across their boundaries.",
  "key": "integration-test",
  "topic": "Testing"
 },
 {
  "cat": "Software",
  "word": "End-to-end test",
  "how": "END tuh END TEST",
  "joke": "We made it through the door. There is no floor.",
  "meaning": "Run a complete user journey through the system, such as ordering an item and seeing the receipt.",
  "key": "end-to-end-test",
  "topic": "Testing"
 },
 {
  "cat": "Software",
  "word": "Regression",
  "how": "rih-GRESH-uhn",
  "joke": "Somehow the old bug returned.",
  "meaning": "A change breaks behavior that previously worked.",
  "key": "regression",
  "topic": "Testing"
 },
 {
  "cat": "Software",
  "word": "Flaky test",
  "how": "FLAY-kee TEST",
  "joke": "We fixed it by running it again.",
  "meaning": "A test that sometimes passes and sometimes fails with the same code and inputs.",
  "key": "flaky-test",
  "topic": "Testing"
 },
 {
  "cat": "Software",
  "word": "Edge case",
  "how": "EJ KAYS",
  "joke": "A user named Null would like a word.",
  "meaning": "An unusual input or boundary condition that exercises behavior the happy path misses.",
  "key": "edge-case",
  "topic": "Testing"
 },
 {
  "cat": "Software",
  "word": "Build",
  "how": "BILD",
  "joke": "Congratulations. You have made a slightly larger folder.",
  "meaning": "Turn source files into an artifact you can run or distribute.",
  "key": "build",
  "topic": "Build & release"
 },
 {
  "cat": "Software",
  "word": "CI/CD",
  "how": "see eye see DEE",
  "joke": "My typo is available worldwide.",
  "meaning": "Continuous integration checks changes automatically. Continuous delivery keeps them ready for release, and continuous deployment releases passing changes automatically.",
  "key": "ci-cd",
  "topic": "Build & release"
 },
 {
  "cat": "Software",
  "word": "Staging",
  "how": "STAY-jing",
  "joke": "The dress rehearsal had three users and a fake credit card.",
  "meaning": "A production-like environment for trying a release before real users get it.",
  "key": "staging",
  "topic": "Build & release"
 },
 {
  "cat": "Software",
  "word": "Production",
  "how": "pruh-DUK-shuhn",
  "joke": "The dress rehearsal has ended.",
  "meaning": "The live environment real users depend on.",
  "key": "production",
  "topic": "Build & release"
 },
 {
  "cat": "Software",
  "word": "Deploy",
  "how": "dih-PLOY",
  "joke": "Ah. That button was connected.",
  "meaning": "Install or publish a build to an environment where it can run. Pushing code only deploys it if automation is set up to do that.",
  "key": "deploy",
  "topic": "Build & release"
 },
 {
  "cat": "Software",
  "word": "Rollback",
  "how": "ROHL-bak",
  "joke": "We have shipped yesterday.",
  "meaning": "Return a running system to a previous version when a release goes wrong.",
  "key": "rollback",
  "topic": "Build & release"
 }
];
