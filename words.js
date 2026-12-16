const words = [
 {
  "cat": "Graphics",
  "word": "Specular occlusion",
  "how": "SPEK-yuh-ler uh-KLOO-zhuhn",
  "joke": "The inside of the drawer is reflecting God.",
  "meaning": "Nearby objects block reflections that would otherwise show up in a glossy surface.",
  "tags": "spacial spatial occlusion shiny corner metallic",
  "key": "specular-occlusion"
 },
 {
  "cat": "Graphics",
  "word": "Micro-shadowing",
  "how": "MY-kroh SHAD-oh-ing",
  "joke": "Even the pores have a lighting budget.",
  "meaning": "Tiny surface details cast shadows on each other.",
  "tags": "skin pores small detail",
  "key": "micro-shadowing"
 },
 {
  "cat": "Graphics",
  "word": "Screen-space reflections",
  "how": "skreen spays ri-FLEK-shuhnz",
  "joke": "I turned around and the building left the puddle.",
  "meaning": "Build reflections from what’s already visible on screen. Offscreen details can disappear.",
  "tags": "ssr mirror floor water",
  "key": "screen-space-reflections"
 },
 {
  "cat": "Graphics",
  "word": "Hi-Z SSR",
  "how": "high zee ess ess AR",
  "joke": "Even my reflection is skipping work.",
  "meaning": "A hierarchy of depth buffers lets screen-space reflection rays skip empty regions faster.",
  "tags": "hierarchical z reflections",
  "key": "hi-z-ssr"
 },
 {
  "cat": "Graphics",
  "word": "Reflection probes",
  "how": "ri-FLEK-shuhn prohbz",
  "joke": "The kettle is reflecting a forest. We’re on floor 38.",
  "meaning": "Local snapshots of the surroundings that shiny objects can use for reflections.",
  "tags": "metal cubemap office",
  "key": "reflection-probes"
 },
 {
  "cat": "Graphics",
  "word": "Reflection captures",
  "how": "ri-FLEK-shuhn KAP-cherz",
  "joke": "A group photo for the cutlery.",
  "meaning": "Stored views of the scene used to approximate reflections on nearby objects.",
  "tags": "probes shiny metal",
  "key": "reflection-captures"
 },
 {
  "cat": "Graphics",
  "word": "Parallax-corrected cubemaps",
  "how": "PAIR-uh-laks kuh-REK-tid KYOOB-maps",
  "joke": "The mirror has finally learned where the walls are.",
  "meaning": "Adjust an environment reflection for where the shiny object sits inside a room.",
  "tags": "box projected reflections room",
  "key": "parallax-corrected-cubemaps"
 },
 {
  "cat": "Graphics",
  "word": "Planar reflections",
  "how": "PLAY-ner ri-FLEK-shuhnz",
  "joke": "Render the room twice. The floor asked nicely.",
  "meaning": "A mirrored view of the scene drawn for one flat reflective surface.",
  "tags": "mirror floor water glossy",
  "key": "planar-reflections"
 },
 {
  "cat": "Graphics",
  "word": "Ray-traced reflections",
  "how": "ray trayst ri-FLEK-shuhnz",
  "joke": "Finally, a reason for the fans to scream too.",
  "meaning": "Follow reflected rays into the scene to find what a surface reflects, even off screen.",
  "tags": "raytracing realistic mirror",
  "key": "ray-traced-reflections"
 },
 {
  "cat": "Graphics",
  "word": "Hybrid reflections",
  "how": "HY-brid ri-FLEK-shuhnz",
  "joke": "Two methods in a trench coat.",
  "meaning": "Combine reflection methods, such as screen-space first and ray tracing for missing details.",
  "tags": "ssr rt fallback",
  "key": "hybrid-reflections"
 },
 {
  "cat": "Graphics",
  "word": "Stochastic SSR",
  "how": "stuh-KAS-tik ess ess AR",
  "joke": "The floor is doing statistics.",
  "meaning": "Randomly sample screen-space reflection directions to approximate rough surfaces, then filter the noise.",
  "tags": "random blurry reflections",
  "key": "stochastic-ssr"
 },
 {
  "cat": "Graphics",
  "word": "Fresnel effect",
  "how": "fruh-NEL ih-FEKT",
  "joke": "Fresno is in California. We’re doing water.",
  "meaning": "Water and glass reflect more light when seen at a shallow angle.",
  "tags": "fresno shiny glass lake",
  "key": "fresnel-effect"
 },
 {
  "cat": "Graphics",
  "word": "Specular highlights",
  "how": "SPEK-yuh-ler HY-lyts",
  "joke": "Our grape has a ring light.",
  "meaning": "Bright reflections of light sources on a surface.",
  "tags": "shiny reflections light",
  "key": "specular-highlights"
 },
 {
  "cat": "Graphics",
  "word": "Specular anti-aliasing",
  "how": "SPEK-yuh-ler an-tee AY-lee-uh-sing",
  "joke": "The chain mail has stopped broadcasting Morse code.",
  "meaning": "Reduce the flicker of tiny bright glints as the camera moves.",
  "tags": "shimmer glitter sparkles",
  "key": "specular-anti-aliasing"
 },
 {
  "cat": "Graphics",
  "word": "Inline ray tracing",
  "how": "IN-lyne ray TRAY-sing",
  "joke": "Just one little ray. As a treat.",
  "meaning": "Run a ray query inside an existing shader to check what it hits.",
  "tags": "light shadow reflection query",
  "key": "inline-ray-tracing"
 },
 {
  "cat": "Graphics",
  "word": "Bounding volume hierarchy",
  "how": "BOWN-ding VOL-yoom HY-uh-rahr-kee",
  "joke": "Boxes in boxes. Your GPU is moving house.",
  "meaning": "Nested bounds group nearby objects so a ray can skip whole groups it misses.",
  "tags": "bvh ray tracing optimization",
  "key": "bounding-volume-hierarchy"
 },
 {
  "cat": "Graphics",
  "word": "Horizon-based occlusion",
  "how": "huh-RY-zuhn bayst uh-KLOO-zhuhn",
  "joke": "Somebody tell the canyon it’s blocking the sun.",
  "meaning": "Estimate ambient shading by measuring how much nearby geometry blocks the horizon.",
  "tags": "hbao ambient occlusion depth",
  "key": "horizon-based-occlusion"
 },
 {
  "cat": "Graphics",
  "word": "Volumetric scattering",
  "how": "vol-yuh-MET-rik SKAT-er-ing",
  "joke": "The air has a rendering budget now.",
  "meaning": "Light scatters in fog, dust or smoke, making shafts of light visible.",
  "tags": "god rays atmosphere cinematic haze",
  "key": "volumetric-scattering"
 },
 {
  "cat": "Graphics",
  "word": "Anisotropic filtering",
  "how": "an-eye-suh-TROP-ik FIL-ter-ing",
  "joke": "The road got glasses.",
  "meaning": "Keep textures sharp when looking across them at a steep angle.",
  "tags": "af textures blurry road",
  "key": "anisotropic-filtering"
 },
 {
  "cat": "Graphics",
  "word": "Temporal anti-aliasing",
  "how": "TEM-puh-ruhl an-tee AY-lee-uh-sing",
  "joke": "Consulting the past to fix these stairs.",
  "meaning": "Blend samples across frames to smooth jagged edges and reduce shimmering.",
  "tags": "taa flicker edges",
  "key": "temporal-anti-aliasing"
 },
 {
  "cat": "Graphics",
  "word": "Chromatic aberration",
  "how": "kroh-MAT-ik ab-uh-RAY-shuhn",
  "joke": "Paid $2,000 to simulate a $7 lens.",
  "meaning": "Color fringes appear where a lens focuses colors differently, often near image edges.",
  "tags": "camera retro fringe cinematic",
  "key": "chromatic-aberration"
 },
 {
  "cat": "Games",
  "word": "Inverse kinematics",
  "how": "in-VURS kin-uh-MAT-iks",
  "joke": "Feet have agreed to meet the stairs.",
  "meaning": "Work backward from a hand or foot position to find the joint angles that reach it.",
  "tags": "feet animation ik stairs",
  "key": "inverse-kinematics"
 },
 {
  "cat": "Games",
  "word": "Procedural generation",
  "how": "pruh-SEE-jer-uhl jen-uh-RAY-shuhn",
  "joke": "Infinite caves. One mushroom.",
  "meaning": "Create levels or objects from rules and inputs instead of placing every detail by hand.",
  "tags": "random seed terrain generation",
  "key": "procedural-generation"
 },
 {
  "cat": "Games",
  "word": "Client-side prediction",
  "how": "KLY-uhnt syd pri-DIK-shuhn",
  "joke": "I’m already there. Tell the server.",
  "meaning": "Simulate your input locally before the server confirms the result, then reconcile any differences.",
  "tags": "network lag rubber band multiplayer",
  "key": "client-side-prediction"
 },
 {
  "cat": "SaaS",
  "word": "Multi-tenancy",
  "how": "MUL-tee TEN-uhn-see",
  "joke": "One building. Please lock the bathrooms.",
  "meaning": "Multiple customers share a running application while their data and settings stay separate.",
  "tags": "b2b organizations teams workspaces",
  "key": "multi-tenancy"
 },
 {
  "cat": "SaaS",
  "word": "Eventual consistency",
  "how": "ih-VEN-choo-uhl kuhn-SIS-tuhn-see",
  "joke": "Your new profile photo is still in customs.",
  "meaning": "If updates stop, replicas eventually agree even if reads briefly return older data.",
  "tags": "sync lag stale cache distributed",
  "key": "eventual-consistency"
 },
 {
  "cat": "SaaS",
  "word": "Exponential backoff",
  "how": "ek-spuh-NEN-shuhl BAK-awf",
  "joke": "Try again. But with increasingly good manners.",
  "meaning": "Wait progressively longer between retries, usually multiplying the delay each time.",
  "tags": "retry errors api outage",
  "key": "exponential-backoff"
 },
 {
  "cat": "SaaS",
  "word": "Webhook fan-out",
  "how": "WEB-hook FAN-owt",
  "joke": "One invoice. Six departments notified.",
  "meaning": "Deliver one event to multiple subscribed endpoints.",
  "tags": "api integration async message",
  "key": "webhook-fan-out"
 },
 {
  "cat": "SaaS",
  "word": "Cohort retention",
  "how": "KOH-hort ri-TEN-shuhn",
  "joke": "Did anyone from last Tuesday come back?",
  "meaning": "Track how many users with a shared starting point keep returning over time.",
  "tags": "churn analytics users growth",
  "key": "cohort-retention"
 },
 {
  "cat": "Design",
  "word": "Skeuomorphism",
  "how": "skyoo-uh-MOR-fiz-uhm",
  "joke": "My calendar is made of leather again.",
  "meaning": "Digital controls borrow the appearance of physical objects.",
  "tags": "realistic ui texture retro",
  "key": "skeuomorphism"
 },
 {
  "cat": "Design",
  "word": "Bézier curve",
  "how": "BEZ-ee-ay kurv",
  "joke": "Turns out the squiggle has a French name.",
  "meaning": "A curve shaped by control points, useful for vector paths and easing motion.",
  "tags": "transition easing animation bezier",
  "key": "bézier-curve"
 },
 {
  "cat": "Audio",
  "word": "Spatial occlusion",
  "how": "SPAY-shuhl uh-KLOO-zhuhn",
  "joke": "The wall is finally doing something.",
  "meaning": "In spatial audio, a wall between you and a sound can make it quieter and more muffled.",
  "tags": "spacial occlusion 3d blocked",
  "key": "spatial-occlusion"
 },
 {
  "cat": "Audio",
  "word": "Binaural rendering",
  "how": "by-NAW-ruhl REN-der-ing",
  "joke": "I turned around. I live alone.",
  "meaning": "Simulate how sound reaches both ears to suggest a 3D position over headphones.",
  "tags": "spatial audio hrtf",
  "key": "binaural-rendering"
 },
 {
  "cat": "Writing",
  "word": "Anaphora",
  "how": "uh-NAF-er-uh",
  "joke": "More agents. More tokens. More invoices.",
  "meaning": "Repeat the same opening at the start of successive phrases for emphasis.",
  "tags": "rhythm repeat",
  "key": "anaphora"
 },
 {
  "cat": "Writing",
  "word": "Onomatopoeia",
  "how": "on-uh-mat-uh-PEE-uh",
  "joke": "Bonk, but with student debt.",
  "meaning": "A word that imitates the sound it describes.",
  "tags": "sound word",
  "key": "onomatopoeia"
 },
 {
  "cat": "Graphics",
  "word": "Ambient occlusion",
  "how": "AM-bee-uhnt uh-KLOO-zhuhn",
  "joke": "Why is the couch hovering? It pays rent. Put it down.",
  "meaning": "Soft darkening where nearby surfaces block surrounding light.",
  "tags": "floating furniture shadows flat grounded contact chair desk floor",
  "key": "ambient-occlusion"
 },
 {
  "cat": "Games",
  "word": "Coyote time",
  "how": "ky-OH-tee time",
  "joke": "I PRESSED JUMP. Check the tapes.",
  "meaning": "A tiny grace period when you can still jump after leaving a ledge.",
  "tags": "late platformer edge unresponsive missed unfair jump",
  "key": "coyote-time"
 },
 {
  "cat": "SaaS",
  "word": "Optimistic UI",
  "how": "op-tuh-MIS-tik yoo-EYE",
  "joke": "I liked a post. Why are we calling a meeting in Virginia?",
  "meaning": "Show the change immediately while the server catches up.",
  "tags": "slow laggy instant delay feedback loading save click",
  "key": "optimistic-ui"
 },
 {
  "cat": "Graphics",
  "word": "Roughness map",
  "how": "RUF-nuhs map",
  "joke": "Who buttered the entire office?",
  "meaning": "A texture that controls how blurry or sharp reflections are across a surface.",
  "tags": "why everything looks wet plastic greasy shiny gloss texture realistic floor",
  "key": "roughness-map"
 },
 {
  "cat": "Games",
  "word": "Hitstop",
  "how": "HIT-stop",
  "joke": "I punched a fridge and it felt like unsubscribing.",
  "meaning": "A split-second freeze on impact that gives a hit more weight.",
  "tags": "punch impact weak weight feel juicy combat",
  "key": "hitstop"
 },
 {
  "cat": "SaaS",
  "word": "Empty state",
  "how": "EMP-tee stayt",
  "joke": "I made an account and got a white rectangle.",
  "meaning": "What a screen shows before there’s anything to display.",
  "tags": "empty dashboard no data blank onboarding first use",
  "key": "empty-state"
 },
 {
  "cat": "Design",
  "word": "Visual hierarchy",
  "how": "VIZH-oo-uhl HY-uh-rahr-kee",
  "joke": "Every button thinks it’s the main character.",
  "meaning": "Size, contrast and spacing that tell your eye where to go first.",
  "tags": "busy messy clutter crowded clean premium focus better looks ass ui ux",
  "key": "visual-hierarchy"
 },
 {
  "cat": "Audio",
  "word": "Ducking",
  "how": "DUK-ing",
  "joke": "The lore is losing a fistfight with the soundtrack.",
  "meaning": "One sound automatically gets quieter when another comes in.",
  "tags": "voice hear speech loud mix volume talking",
  "key": "ducking"
 },
 {
  "cat": "Writing",
  "word": "Active voice",
  "how": "AK-tiv voys",
  "joke": "“Mistakes were made.” Cool. By which one of you?",
  "meaning": "Put the person doing the thing in the subject position.",
  "tags": "passive blame vague human direct copy text",
  "key": "active-voice"
 },
 {
  "cat": "Games",
  "word": "Input buffering",
  "how": "IN-put BUF-er-ing",
  "joke": "My spacebar has witnesses.",
  "meaning": "Remember a button press made a little too early and use it when the move becomes legal.",
  "tags": "jump early lag missed inputs combo movement unresponsive",
  "key": "input-buffering"
 },
 {
  "cat": "SaaS",
  "word": "Idempotency",
  "how": "eye-dem-POH-tuhn-see",
  "joke": "I double-clicked and now I own two annual plans.",
  "meaning": "Repeating the same request has the same effect as sending it once.",
  "tags": "duplicate charge double click payment twice retry billing",
  "key": "idempotency"
 },
 {
  "cat": "Design",
  "word": "Kerning",
  "how": "KUR-ning",
  "joke": "Why are the A and V getting divorced?",
  "meaning": "Fine-tuning the space between a particular pair of letters.",
  "tags": "font spacing letters typography logo",
  "key": "kerning"
 },
 {
  "cat": "Audio",
  "word": "Foley",
  "how": "FOH-lee",
  "joke": "My guy is sprinting through gravel in airplane mode.",
  "meaning": "Recorded everyday sounds performed to match on-screen action.",
  "tags": "walking silent footsteps realistic sound effects",
  "key": "foley"
 },
 {
  "cat": "Writing",
  "word": "Microcopy",
  "how": "MY-kroh-kop-ee",
  "joke": "“Are you sure?” I wasn’t even sure before you asked.",
  "meaning": "Small bits of interface text that help people make decisions.",
  "tags": "ux ui button copy text form dialog",
  "key": "microcopy"
 },
 {
  "cat": "Graphics",
  "word": "Global illumination",
  "how": "GLOH-buhl ih-loo-muh-NAY-shuhn",
  "joke": "The sun came in the window and stopped working.",
  "meaning": "Lighting that includes light bouncing between surfaces.",
  "tags": "dark room interior indirect light flat real realistic office",
  "key": "global-illumination"
 },
 {
  "cat": "Games",
  "word": "Diegetic UI",
  "how": "dy-uh-JET-ik yoo-EYE",
  "joke": "I’m exploring a cave with fourteen browser tabs on my face.",
  "meaning": "Information shown on objects that belong to the game world.",
  "tags": "immersive hud screen too much stuff interface clutter menus",
  "key": "diegetic-ui"
 },
 {
  "cat": "SaaS",
  "word": "Debouncing",
  "how": "dee-BOWN-sing",
  "joke": "I typed “cat” and the server looked up C, CA and CAT.",
  "meaning": "Wait for a short pause before acting on a burst of events.",
  "tags": "slow search typing calls requests many performance api",
  "key": "debouncing"
 },
 {
  "cat": "Design",
  "word": "Whitespace",
  "how": "WYTE-spays",
  "joke": "Give the pricing page a minute alone.",
  "meaning": "Empty space that groups related elements and separates unrelated ones.",
  "tags": "cramped tight clean spacing gap padding premium breathing room",
  "key": "whitespace"
 },
 {
  "cat": "Audio",
  "word": "Reverb",
  "how": "REE-vurb",
  "joke": "This cathedral sounds like the inside of a sock.",
  "meaning": "The trail of reflections that tells your ears how big a space is.",
  "tags": "echo room space dry hall church",
  "key": "reverb"
 },
 {
  "cat": "Writing",
  "word": "Specificity",
  "how": "spes-uh-FIS-uh-tee",
  "joke": "“Unlock seamless productivity.” Sir, it’s a timer.",
  "meaning": "Naming the exact action, object or outcome instead of making a vague promise.",
  "tags": "generic ai slop vague marketing copy landing page better human",
  "key": "specificity"
 },
 {
  "cat": "Games",
  "word": "Camera damping",
  "how": "KAM-ruh DAM-ping",
  "joke": "The camera is attached to his teeth.",
  "meaning": "Smoothing that eases the camera toward its target.",
  "tags": "jerky jitter shaky smooth tracking follow nausea motion",
  "key": "camera-damping"
 },
 {
  "cat": "SaaS",
  "word": "Skeleton screen",
  "how": "SKEL-uh-tuhn skreen",
  "joke": "I’ve seen this spinner more than my family.",
  "meaning": "Placeholders that match the shape of the content being loaded.",
  "tags": "spinner slow waiting blank loading jump",
  "key": "skeleton-screen"
 },
 {
  "cat": "Design",
  "word": "Progressive disclosure",
  "how": "pruh-GRES-iv dis-KLOH-zher",
  "joke": "I just want to export a PNG. Why am I in a cockpit?",
  "meaning": "Reveal advanced options only when someone needs them.",
  "tags": "overwhelming settings complicated clutter simple clean",
  "key": "progressive-disclosure"
 },
 {
  "cat": "Audio",
  "word": "Clipping",
  "how": "KLIP-ing",
  "joke": "I laughed once and the microphone turned into a fax machine.",
  "meaning": "Distortion when a signal exceeds the level a system can handle.",
  "tags": "distorted broken loud mic crackle peaks",
  "key": "clipping"
 },
 {
  "cat": "Writing",
  "word": "Parallelism",
  "how": "PAIR-uh-lel-iz-uhm",
  "joke": "Create a file. Editing a file. The deletion experience.",
  "meaning": "Matching grammar across items that do the same kind of job.",
  "tags": "inconsistent list grammar rhythm menu labels",
  "key": "parallelism"
 },
 {
  "cat": "Graphics",
  "word": "Depth of field",
  "how": "depth uhv FEELD",
  "joke": "Why can I read a parking ticket three miles away?",
  "meaning": "The range of distances that look sharp in an image.",
  "tags": "blur blurry focus bokeh cinematic camera lens",
  "key": "depth-of-field"
 },
 {
  "cat": "Games",
  "word": "Game juice",
  "how": "gaym JOOS",
  "joke": "I picked up a rare item. The number changed. Incredible.",
  "meaning": "Small bursts of feedback that make actions feel satisfying.",
  "tags": "boring rewarding satisfying feedback feel fun juicy",
  "key": "game-juice"
 },
 {
  "cat": "SaaS",
  "word": "Feature flag",
  "how": "FEE-cher flag",
  "joke": "Can we ruin Tuesday for just five people first?",
  "meaning": "A switch that enables a feature for some users without a new deployment.",
  "tags": "rollout beta testing release gradual deploy",
  "key": "feature-flag"
 },
 {
  "cat": "Design",
  "word": "Affordance",
  "how": "uh-FOR-duhns",
  "joke": "Apparently the gray rectangle was a button. Huge if true.",
  "meaning": "An action an object makes possible, such as pressing or dragging.",
  "tags": "clickable confusing looks disabled drag ux",
  "key": "affordance"
 },
 {
  "cat": "Audio",
  "word": "Crossfade",
  "how": "KRAWS-fayd",
  "joke": "The music changed rooms before I did.",
  "meaning": "One sound fades out while the next fades in.",
  "tags": "abrupt transition switch smooth music",
  "key": "crossfade"
 },
 {
  "cat": "Writing",
  "word": "Inverted pyramid",
  "how": "in-VUR-tid PEER-uh-mid",
  "joke": "Five paragraphs in. Is the server up or down?",
  "meaning": "Lead with the most important fact, then add context in decreasing order of importance.",
  "tags": "long buried lede news announcement concise short",
  "key": "inverted-pyramid"
 },
 {
  "cat": "Graphics",
  "word": "Subsurface scattering",
  "how": "sub-SUR-fis SKAT-er-ing",
  "joke": "Our protagonist is made of discount candle wax.",
  "meaning": "Light enters a material, spreads inside it and exits nearby.",
  "tags": "skin realistic plastic face wax translucent flesh",
  "key": "subsurface-scattering"
 },
 {
  "cat": "Games",
  "word": "Squash and stretch",
  "how": "skwosh and STRECH",
  "joke": "The slime lands like a company laptop.",
  "meaning": "Deforming a shape to sell motion and weight while keeping its apparent volume.",
  "tags": "bounce bouncy animation stiff weight landing",
  "key": "squash-and-stretch"
 },
 {
  "cat": "SaaS",
  "word": "Audit log",
  "how": "AW-dit log",
  "joke": "Somebody renamed Production to Production Final FINAL.",
  "meaning": "A history of who changed what and when.",
  "tags": "history changes who deleted tracking activity records",
  "key": "audit-log"
 },
 {
  "cat": "Design",
  "word": "Tabular figures",
  "how": "TAB-yuh-ler FIG-yerz",
  "joke": "The revenue counter does a little dance every time we lose a dollar.",
  "meaning": "Digits that all take up the same width.",
  "tags": "numbers jumping jitter dashboard table typography alignment",
  "key": "tabular-figures"
 },
 {
  "cat": "Audio",
  "word": "Dynamic range",
  "how": "dy-NAM-ik raynj",
  "joke": "Dialogue at 2%. Door closing at IMAX.",
  "meaning": "The gap between the quietest and loudest parts of a sound.",
  "tags": "quiet loud volume uneven compressor sound mix",
  "key": "dynamic-range"
 },
 {
  "cat": "Writing",
  "word": "Bathos",
  "how": "BAY-thoss",
  "joke": "I came. I saw. I accepted all cookies.",
  "meaning": "A sudden drop from grand language to something hilariously ordinary.",
  "tags": "funny humor joke comedy anticlimax",
  "key": "bathos"
 },
 {
  "cat": "Graphics",
  "word": "Normal map",
  "how": "NOR-muhl map",
  "joke": "This brick wall is a JPEG with a mortgage.",
  "meaning": "A texture that changes how light hits a surface to suggest fine bumps.",
  "tags": "flat bumpy detail texture wall lighting",
  "key": "normal-map"
 },
 {
  "cat": "Games",
  "word": "Dead zone",
  "how": "ded zohn",
  "joke": "I put the controller down and he left town.",
  "meaning": "A small range of stick movement around center that the game ignores.",
  "tags": "drift controller joystick walking itself",
  "key": "dead-zone"
 },
 {
  "cat": "SaaS",
  "word": "Undo window",
  "how": "un-DOO WIN-doh",
  "joke": "That was the wrong spreadsheet and I have become religious.",
  "meaning": "A short period when someone can reverse an action.",
  "tags": "mistake recover accidental delete",
  "key": "undo-window"
 },
 {
  "cat": "Design",
  "word": "Optical alignment",
  "how": "OP-ti-kuhl uh-LYNE-muhnt",
  "joke": "It’s centered mathematically. My eyes have filed an appeal.",
  "meaning": "Positioning something by how balanced it looks to the eye.",
  "tags": "icon off center uneven spacing balance",
  "key": "optical-alignment"
 },
 {
  "cat": "Audio",
  "word": "Stereo panning",
  "how": "STAIR-ee-oh PAN-ing",
  "joke": "The train went left. Both ears disagree.",
  "meaning": "Placing a sound between the left and right channels.",
  "tags": "direction left right headphones space spatial",
  "key": "stereo-panning"
 },
 {
  "cat": "Writing",
  "word": "Hedging",
  "how": "HEJ-ing",
  "joke": "We might potentially be somewhat ready to possibly ship.",
  "meaning": "Language that softens a claim or signals uncertainty.",
  "tags": "weak confidence vague maybe concise shorter",
  "key": "hedging"
 },
 {
  "cat": "Games",
  "word": "Parallax",
  "how": "PAIR-uh-laks",
  "joke": "Why is the mountain chasing me?",
  "meaning": "Nearby scenery appears to move faster than the distant background.",
  "tags": "background layers distant depth flat scrolling 2d",
  "key": "parallax"
 },
 {
  "cat": "SaaS",
  "word": "Pagination",
  "how": "paj-uh-NAY-shuhn",
  "joke": "Good news. All 80,000 invoices are on this page.",
  "meaning": "Splitting a long list into smaller pages.",
  "tags": "long list many rows slow infinite scroll table",
  "key": "pagination"
 },
 {
  "cat": "Enterprise",
  "word": "OIDC",
  "how": "oh eye dee SEE",
  "joke": "CHAT, GOOGLE KNOWS IT’S ME. TELL THE OTHER WEBSITE.",
  "meaning": "OpenID Connect lets an app verify who signed in through an identity provider. It builds on OAuth 2.0.",
  "tags": "open id login authentication single sign on",
  "key": "oidc"
 },
 {
  "cat": "Enterprise",
  "word": "RBAC",
  "how": "AR-back",
  "joke": "I made chat a moderator. Why can they run payroll?",
  "meaning": "Role-based access control gives people permissions through roles like viewer, editor or billing admin.",
  "tags": "authorization roles access permissions",
  "key": "rbac"
 },
 {
  "cat": "Enterprise",
  "word": "SAML",
  "how": "SAM-uhl",
  "joke": "My employer sent a signed XML document confirming I’m Dave.",
  "meaning": "Security Assertion Markup Language lets an identity provider tell an app who signed in, often for enterprise single sign-on.",
  "tags": "xml federation login authentication",
  "key": "saml"
 },
 {
  "cat": "Enterprise",
  "word": "SCIM",
  "how": "skim",
  "joke": "We fired all 46 agents. Please tell the other 45 apps.",
  "meaning": "System for Cross-domain Identity Management lets a directory sync users and groups with other apps.",
  "tags": "provisioning deprovisioning onboarding offboarding directory",
  "key": "scim"
 },
 {
  "cat": "Enterprise",
  "word": "SSO",
  "how": "ess ess OH",
  "joke": "One login to open every app I’m avoiding.",
  "meaning": "Single sign-on lets you sign in once to reach multiple connected apps.",
  "tags": "identity login federation",
  "key": "sso"
 },
 {
  "cat": "Enterprise",
  "word": "OAuth 2.0",
  "how": "OH-awth two point OH",
  "joke": "You may see when I’m free. You may not become me.",
  "meaning": "An authorization framework that lets one app grant another limited access to resources, such as a calendar.",
  "tags": "oauth2 delegation scope delegated authorization",
  "key": "oauth-2.0"
 },
 {
  "cat": "Enterprise",
  "word": "ABAC",
  "how": "AY-back",
  "joke": "You’re a manager, but are you a manager in Belgium on a Tuesday?",
  "meaning": "Attribute-based access control checks facts about the user, resource, action and context against a policy.",
  "tags": "permissions authorization policies",
  "key": "abac"
 },
 {
  "cat": "Enterprise",
  "word": "ReBAC",
  "how": "REE-back",
  "joke": "He’s my boss’s boss’s boss. It’s still my spreadsheet.",
  "meaning": "Relationship-based access control uses connections like ownership, team membership and sharing to decide who gets access.",
  "tags": "authorization permissions graph",
  "key": "rebac"
 },
 {
  "cat": "Enterprise",
  "word": "MFA",
  "how": "em eff AY",
  "joke": "My phone is downstairs. I guess I’m done working.",
  "meaning": "Multi-factor authentication requires different kinds of proof, such as something you know and something you have.",
  "tags": "2fa verification login",
  "key": "mfa"
 },
 {
  "cat": "Enterprise",
  "word": "IAM",
  "how": "eye ay EM",
  "joke": "Who am I? What can I do? Finally, software for that.",
  "meaning": "Identity and access management covers how an organization manages identities and what they can access.",
  "tags": "users accounts permissions",
  "key": "iam"
 },
 {
  "cat": "Enterprise",
  "word": "IdP",
  "how": "eye dee PEE",
  "joke": "The guy at the door who actually recognizes me.",
  "meaning": "An identity provider verifies users and shares sign-in information with connected apps.",
  "tags": "identity login sso authentication",
  "key": "idp"
 },
 {
  "cat": "Enterprise",
  "word": "JIT provisioning",
  "how": "jit pruh-VIZH-uhn-ing",
  "joke": "Your account did not exist until you observed it.",
  "meaning": "Just-in-time provisioning creates a user’s account when they first sign in through a trusted provider.",
  "tags": "onboarding identity sso",
  "key": "jit-provisioning"
 },
 {
  "cat": "Enterprise",
  "word": "Access review",
  "how": "AK-sess ri-VYOO",
  "joke": "Why does the wedding photographer still have Jira?",
  "meaning": "A periodic check that people still need the permissions they have.",
  "tags": "certification recertification audit governance",
  "key": "access-review"
 },
 {
  "cat": "Enterprise",
  "word": "Separation of duties",
  "how": "sep-uh-RAY-shuhn uhv DOO-teez",
  "joke": "Apparently I can’t approve my own $80,000 gaming chair.",
  "meaning": "Split sensitive tasks across different people. One person submits an expense and another approves it.",
  "tags": "sod segregation of duties compliance approvals",
  "key": "separation-of-duties"
 },
 {
  "cat": "Enterprise",
  "word": "Least privilege",
  "how": "leest PRIV-uh-lij",
  "joke": "The intern wanted dark mode. Who gave him the company?",
  "meaning": "Give a person or service only the access needed for its work.",
  "tags": "principle of permissions policy",
  "key": "least-privilege"
 },
 {
  "cat": "Enterprise",
  "word": "Tenant isolation",
  "how": "TEN-uhnt eye-suh-LAY-shuhn",
  "joke": "Same cloud. Separate underwear drawers.",
  "meaning": "Keep each customer’s data and resources separate inside a shared service.",
  "tags": "multi tenancy b2b organizations",
  "key": "tenant-isolation"
 },
 {
  "cat": "Enterprise",
  "word": "Data residency",
  "how": "DAY-tuh REZ-ih-duhn-see",
  "joke": "My spreadsheet lives in Frankfurt. I’ve never been.",
  "meaning": "The geographic location where a service stores data.",
  "tags": "region location hosting",
  "key": "data-residency"
 },
 {
  "cat": "Enterprise",
  "word": "Data retention",
  "how": "DAY-tuh ri-TEN-shuhn",
  "joke": "That Slack message from 2017 has a better pension than I do.",
  "meaning": "A policy defining how long to keep information and what happens when that time ends.",
  "tags": "deletion archive lifecycle",
  "key": "data-retention"
 },
 {
  "cat": "Enterprise",
  "word": "BYOK",
  "how": "bee why oh KAY",
  "joke": "The cloud came unfurnished.",
  "meaning": "Bring your own key lets a customer supply an encryption key for a service to use.",
  "tags": "kms encryption customer managed keys",
  "key": "byok"
 },
 {
  "cat": "Enterprise",
  "word": "DLP",
  "how": "dee el PEE",
  "joke": "Outlook just asked if I really meant to send payroll to the dentist.",
  "meaning": "Data loss prevention identifies sensitive information and helps prevent unintended sharing.",
  "tags": "compliance classification",
  "key": "dlp"
 },
 {
  "cat": "Enterprise",
  "word": "SIEM",
  "how": "sim",
  "joke": "One dashboard to tell me it’s 3 a.m. in seven time zones.",
  "meaning": "Security information and event management brings security events from multiple systems together for analysis.",
  "tags": "logs security operations",
  "key": "siem"
 },
 {
  "cat": "Enterprise",
  "word": "SOC 2",
  "how": "sock TOO",
  "joke": "The auditor wants evidence. Can I send him the vibe?",
  "meaning": "A System and Organization Controls 2 report describes an independent auditor’s assessment of a service provider’s controls.",
  "tags": "soc2 compliance audit trust services",
  "key": "soc-2"
 },
 {
  "cat": "Enterprise",
  "word": "ISO 27001",
  "how": "EYE-soh twenty-seven thousand ONE",
  "joke": "We have a policy for writing policies. I wrote it.",
  "meaning": "An international standard for setting up and improving an information security management system.",
  "tags": "iso27001 isms compliance certification",
  "key": "iso-27001"
 },
 {
  "cat": "Enterprise",
  "word": "BYOC",
  "how": "bee why oh SEE",
  "joke": "We supply the software. You supply the terrifying cloud bill.",
  "meaning": "Bring your own cloud means the software runs in the customer’s cloud account.",
  "tags": "deployment hosting infrastructure",
  "key": "byoc"
 },
 {
  "cat": "Enterprise",
  "word": "SLA",
  "how": "ess el AY",
  "joke": "We said “basically always” and Legal added decimals.",
  "meaning": "A service level agreement defines commitments to a customer and what happens if the provider misses them.",
  "tags": "uptime contract credits availability",
  "key": "sla"
 },
 {
  "cat": "Enterprise",
  "word": "SLO",
  "how": "ess el OH",
  "joke": "We aim for 99.9%. The other 0.1% is the live demo.",
  "meaning": "A service level objective sets a target for a metric over a period, like 99.9% successful requests in 30 days.",
  "tags": "reliability uptime target",
  "key": "slo"
 },
 {
  "cat": "Enterprise",
  "word": "SLI",
  "how": "ess el EYE",
  "joke": "The number we check before saying “works on my machine.”",
  "meaning": "A service level indicator measures actual service behavior, such as the fraction of requests that succeeded.",
  "tags": "metric latency uptime reliability",
  "key": "sli"
 },
 {
  "cat": "Enterprise",
  "word": "RTO",
  "how": "ar tee OH",
  "joke": "How long can I keep saying “almost back” on the status page?",
  "meaning": "Recovery time objective is the target maximum downtime after a disruption.",
  "tags": "outage disaster recovery continuity",
  "key": "rto"
 },
 {
  "cat": "Enterprise",
  "word": "RPO",
  "how": "ar pee OH",
  "joke": "How much of this morning are we prepared to type again?",
  "meaning": "Recovery point objective sets how much recent data loss is tolerable, measured in time.",
  "tags": "backup disaster recovery continuity",
  "key": "rpo"
 },
 {
  "cat": "Enterprise",
  "word": "High availability",
  "how": "high uh-vay-luh-BIL-uh-tee",
  "joke": "Two servers because one of them has plans this weekend.",
  "meaning": "Designing a service to stay available through failures, often with redundant components.",
  "tags": "ha uptime failover redundancy",
  "key": "high-availability"
 },
 {
  "cat": "Enterprise",
  "word": "Disaster recovery",
  "how": "dih-ZAS-ter ri-KUV-uh-ree",
  "joke": "The backup worked. The restore is where the plot thickens.",
  "meaning": "The plans and systems for restoring services and data after a major disruption.",
  "tags": "dr backups business continuity failover",
  "key": "disaster-recovery"
 },
 {
  "cat": "Enterprise",
  "word": "On-prem",
  "how": "on PREM",
  "joke": "The cloud is down the hall. It’s very loud.",
  "meaning": "On-premises software runs on infrastructure at the organization’s own facilities.",
  "tags": "on premises on premise self hosted deployment",
  "key": "on-prem"
 },
 {
  "cat": "Enterprise",
  "word": "VPC",
  "how": "vee pee SEE",
  "joke": "I put a little fence around my part of the internet.",
  "meaning": "A virtual private cloud is a logically isolated network in a public cloud.",
  "tags": "network infrastructure private networking",
  "key": "vpc"
 },
 {
  "cat": "Enterprise",
  "word": "ERP",
  "how": "ee ar PEE",
  "joke": "I ordered a mouse. The warehouse in Düsseldorf knows.",
  "meaning": "Enterprise resource planning software connects business processes such as accounting, inventory and purchasing.",
  "tags": "sap finance operations procurement",
  "key": "erp"
 },
 {
  "cat": "Enterprise",
  "word": "CRM",
  "how": "see ar EM",
  "joke": "I downloaded a PDF. Apparently we’re in a relationship.",
  "meaning": "Customer relationship management software tracks customers, conversations and sales opportunities.",
  "tags": "salesforce pipeline deals sales",
  "key": "crm"
 },
 {
  "cat": "Enterprise",
  "word": "ETL",
  "how": "ee tee EL",
  "joke": "We moved a CSV three feet and now it’s a pipeline.",
  "meaning": "Extract, transform, load means taking data from a source, reshaping it and writing it to a destination.",
  "tags": "warehouse analytics integration data pipeline",
  "key": "etl"
 },
 {
  "cat": "Enterprise",
  "word": "ESB",
  "how": "ee ess BEE",
  "joke": "The bus is late and now payroll is too.",
  "meaning": "An enterprise service bus routes and transforms messages between business applications.",
  "tags": "middleware integration routing",
  "key": "esb"
 },
 {
  "cat": "Enterprise",
  "word": "iPaaS",
  "how": "eye PASS",
  "joke": "I dragged a line from Salesforce to SAP. Please clap.",
  "meaning": "An integration platform as a service connects apps and automates data flows through a hosted platform.",
  "tags": "connectors middleware workflow automation",
  "key": "ipaas"
 },
 {
  "cat": "Enterprise",
  "word": "MDM",
  "how": "em dee EM",
  "joke": "My work phone has a curfew.",
  "meaning": "Mobile device management lets IT configure and manage company devices. In data teams, MDM can also mean master data management.",
  "tags": "device fleet policy endpoints",
  "key": "mdm"
 },
 {
  "cat": "Enterprise",
  "word": "EDI",
  "how": "ee dee EYE",
  "joke": "Two companies finally agreed on what a date looks like.",
  "meaning": "Electronic data interchange lets businesses exchange documents such as purchase orders in agreed formats.",
  "tags": "supply chain invoices business procurement",
  "key": "edi"
 },
 {
  "cat": "Cinematography",
  "word": "Dolly zoom",
  "how": "DAH-lee zoom",
  "joke": "The face stays put. The hallway has a panic attack.",
  "meaning": "Move the camera back while zooming in, or do the reverse. Keep the subject the same size as the background stretches or shrinks.",
  "tags": "",
  "key": "dolly-zoom"
 },
 {
  "cat": "Cinematography",
  "word": "Rack focus",
  "how": "rak FOH-kuhs",
  "joke": "Focus on the engagement ring. Now focus on his other wife.",
  "meaning": "Shift the sharp focus from one subject to another during a shot.",
  "tags": "",
  "key": "rack-focus"
 },
 {
  "cat": "Cinematography",
  "word": "Dutch angle",
  "how": "duch ANG-guhl",
  "joke": "Something is terribly wrong at this parent-teacher conference.",
  "meaning": "Tilt the camera sideways so the horizon slopes and the scene feels off balance.",
  "tags": "",
  "key": "dutch-angle"
 },
 {
  "cat": "Cinematography",
  "word": "Anamorphic lens",
  "how": "an-uh-MOR-fik lenz",
  "joke": "One horizontal lens flare and suddenly the bus is a spaceship.",
  "meaning": "A lens that squeezes a wide view onto the sensor. Stretching the image back out can reveal oval blur and long horizontal flares.",
  "tags": "",
  "key": "anamorphic-lens"
 },
 {
  "cat": "Cinematography",
  "word": "Tracking shot",
  "how": "TRAK-ing shot",
  "joke": "Walk with me. We have three corridors of exposition.",
  "meaning": "Move the camera through the scene, often alongside or behind a moving subject.",
  "tags": "",
  "key": "tracking-shot"
 },
 {
  "cat": "Cinematography",
  "word": "Chiaroscuro",
  "how": "kee-ar-uh-SKYOOR-oh",
  "joke": "One lamp. One pear. One deeply troubled Italian man.",
  "meaning": "Use strong contrast between light and shadow to give faces and objects depth.",
  "tags": "",
  "key": "chiaroscuro"
 },
 {
  "cat": "Cinematography",
  "word": "Mise-en-scène",
  "how": "meez ahn SEN",
  "joke": "That single chair facing the corner was a choice.",
  "meaning": "Everything staged in front of the camera, from lighting and props to where the actors stand.",
  "tags": "",
  "key": "mise-en-scène"
 },
 {
  "cat": "Cinematography",
  "word": "Match cut",
  "how": "mach kut",
  "joke": "Cut from the full moon to a fried egg. Breakfast has a budget.",
  "meaning": "Cut between shots that share a shape, movement or composition to connect two scenes.",
  "tags": "",
  "key": "match-cut"
 },
 {
  "cat": "Cinematography",
  "word": "Establishing shot",
  "how": "ih-STAB-lish-ing shot",
  "joke": "Show the Eiffel Tower so nobody thinks we’re in Ohio.",
  "meaning": "A shot that shows where the action happens and how the space fits together.",
  "tags": "",
  "key": "establishing-shot"
 },
 {
  "cat": "Art",
  "word": "Brutalism",
  "how": "BROO-tuh-liz-uhm",
  "joke": "The building has declined your hug.",
  "meaning": "An architectural style that shows off raw materials, heavy forms and the way a building is put together.",
  "tags": "",
  "key": "brutalism"
 },
 {
  "cat": "Art",
  "word": "Bauhaus",
  "how": "BOW-howss",
  "joke": "Three shapes and a chair I cannot afford.",
  "meaning": "A German school that brought art, craft and industrial design together. Think simple geometry, clear type and functional forms.",
  "tags": "",
  "key": "bauhaus"
 },
 {
  "cat": "Art",
  "word": "Retrofuturism",
  "how": "ret-roh-FYOO-cher-iz-uhm",
  "joke": "The year is 3000. Please insert a cassette.",
  "meaning": "Picture tomorrow the way people in an earlier era imagined it. Try a lunar base with chrome trim and rotary dials.",
  "tags": "",
  "key": "retrofuturism"
 },
 {
  "cat": "Art",
  "word": "Maximalism",
  "how": "MAK-suh-muh-liz-uhm",
  "joke": "That wallpaper needs a second wallpaper.",
  "meaning": "Layer bold colors, patterns and objects so the abundance feels deliberate.",
  "tags": "",
  "key": "maximalism"
 },
 {
  "cat": "Art",
  "word": "Risograph",
  "how": "REE-zoh-graf",
  "joke": "The pink layer is two millimeters late. Perfect.",
  "meaning": "A stencil printer that lays down one ink color at a time. Expect grain, overlapping colors and slight shifts between layers.",
  "tags": "",
  "key": "risograph"
 },
 {
  "cat": "Art",
  "word": "Halftone",
  "how": "HAF-tohn",
  "joke": "Zoom in on the newspaper. Grandpa is dots.",
  "meaning": "Simulate shades with dots that vary in size or spacing.",
  "tags": "",
  "key": "halftone"
 },
 {
  "cat": "Art",
  "word": "Duotone",
  "how": "DOO-oh-tohn",
  "joke": "We blew the entire color budget on purple and orange.",
  "meaning": "Use two inks or colors to build the tonal range of an image. Try navy shadows and peach highlights.",
  "tags": "",
  "key": "duotone"
 },
 {
  "cat": "Art",
  "word": "Lithography",
  "how": "lih-THOG-ruh-fee",
  "joke": "The printer weighs 300 pounds and is a rock.",
  "meaning": "Print from a flat stone or plate using the way grease and water repel each other. A crayon drawing can keep its soft grain.",
  "tags": "",
  "key": "lithography"
 },
 {
  "cat": "Art",
  "word": "Pointillism",
  "how": "POYN-tuh-liz-uhm",
  "joke": "I’m on dot 48,000. The sky is nearly done.",
  "meaning": "Place tiny dots of separate colors side by side so they blend when viewed from a distance.",
  "tags": "",
  "key": "pointillism"
 },
 {
  "cat": "Art",
  "word": "Memphis design",
  "how": "MEM-fis dih-ZYNE",
  "joke": "The geometry teacher opened a bowling alley in 1986.",
  "meaning": "A playful 1980s design style with clashing patterns, bright colors, squiggles and offbeat geometric furniture.",
  "tags": "",
  "key": "memphis-design"
 },
 {
  "cat": "Animation",
  "word": "Anticipation",
  "how": "an-tis-uh-PAY-shuhn",
  "joke": "You have to go a little down before you go a lot up.",
  "meaning": "A small preparatory movement that helps the viewer read the next action, like crouching before a jump.",
  "tags": "",
  "key": "anticipation"
 },
 {
  "cat": "Animation",
  "word": "Follow-through",
  "how": "FAH-loh throo",
  "joke": "He stopped running. His ponytail has another appointment.",
  "meaning": "Let loose parts continue moving after the main body stops.",
  "tags": "",
  "key": "follow-through"
 },
 {
  "cat": "Animation",
  "word": "Secondary motion",
  "how": "SEK-uhn-dair-ee MOH-shuhn",
  "joke": "The walk says confident. The trembling coffee says otherwise.",
  "meaning": "Smaller movements support the main action, like a backpack bouncing with each step.",
  "tags": "",
  "key": "secondary-motion"
 },
 {
  "cat": "Animation",
  "word": "Smear frames",
  "how": "smeer fraymz",
  "joke": "Please do not pause the duck.",
  "meaning": "Stretch or repeat a moving shape for a frame or two to make a fast action read clearly.",
  "tags": "",
  "key": "smear-frames"
 },
 {
  "cat": "Animation",
  "word": "Easing",
  "how": "EE-zing",
  "joke": "The menu arrived without crashing through the wall.",
  "meaning": "Control how speed changes during a movement. Ease out to start fast and slow down near the end.",
  "tags": "",
  "key": "easing"
 },
 {
  "cat": "Animation",
  "word": "Spring damping",
  "how": "spring DAM-ping",
  "joke": "We opened the settings panel in April. It’s still bouncing.",
  "meaning": "Damping removes energy from spring motion. Turn it up to reduce bounce or down for a wobblier landing.",
  "tags": "",
  "key": "spring-damping"
 },
 {
  "cat": "Animation",
  "word": "Overshoot",
  "how": "OH-ver-shoot",
  "joke": "The logo missed its exit by six pixels.",
  "meaning": "Go a little past the target before settling back into place.",
  "tags": "",
  "key": "overshoot"
 },
 {
  "cat": "Animation",
  "word": "Keyframing",
  "how": "KEE-fray-ming",
  "joke": "At frame one, a man. At frame sixty, a very flat man.",
  "meaning": "Set a property such as position or rotation at specific moments to define the main beats of a movement.",
  "tags": "",
  "key": "keyframing"
 },
 {
  "cat": "Animation",
  "word": "Interpolation",
  "how": "in-tur-puh-LAY-shuhn",
  "joke": "The computer has kindly offered to draw Tuesday through Thursday.",
  "meaning": "Calculate the values between keyframes. Linear interpolation changes a value at a constant rate.",
  "tags": "",
  "key": "interpolation"
 },
 {
  "cat": "Modeling",
  "word": "Retopology",
  "how": "ree-tuh-POL-uh-jee",
  "joke": "We rebuilt his face so he could blink.",
  "meaning": "Rebuild a model’s surface mesh with cleaner edge flow, often to help it bend naturally during animation.",
  "tags": "",
  "key": "retopology"
 },
 {
  "cat": "Modeling",
  "word": "UV unwrapping",
  "how": "yoo VEE un-RAP-ing",
  "joke": "Peel the orange. Now draw pants on it.",
  "meaning": "Lay a 3D surface out flat in texture coordinates so a 2D image can wrap around it.",
  "tags": "",
  "key": "uv-unwrapping"
 },
 {
  "cat": "Modeling",
  "word": "Tessellation",
  "how": "tes-uh-LAY-shuhn",
  "joke": "My laptop has identified a need for eight million smaller triangles.",
  "meaning": "Divide a surface into smaller polygons to represent curved or displaced detail.",
  "tags": "",
  "key": "tessellation"
 },
 {
  "cat": "Modeling",
  "word": "Subdivision surfaces",
  "how": "sub-dih-VIZH-uhn SUR-fuh-siz",
  "joke": "I clicked twice and my cube became a dinner roll.",
  "meaning": "Generate a smooth surface by repeatedly refining a simpler control mesh.",
  "tags": "",
  "key": "subdivision-surfaces"
 },
 {
  "cat": "Modeling",
  "word": "Beveling",
  "how": "BEV-uhl-ing",
  "joke": "The desk was sharp enough to cut the light.",
  "meaning": "Replace a sharp edge with a narrow angled or rounded strip that catches highlights.",
  "tags": "",
  "key": "beveling"
 },
 {
  "cat": "Modeling",
  "word": "Displacement mapping",
  "how": "dis-PLAYS-muhnt MAP-ing",
  "joke": "The mountains are legally 3D now.",
  "meaning": "Use a map to move points on a surface so the bumps can change its actual silhouette.",
  "tags": "",
  "key": "displacement-mapping"
 },
 {
  "cat": "Modeling",
  "word": "Texture baking",
  "how": "TEKS-cher BAY-king",
  "joke": "Preheat the GPU to 4096 by 4096.",
  "meaning": "Store details such as lighting or surface normals in textures so they can be reused at render time.",
  "tags": "",
  "key": "texture-baking"
 },
 {
  "cat": "Modeling",
  "word": "Photogrammetry",
  "how": "foh-tuh-GRAM-uh-tree",
  "joke": "I took 183 photos of a single croissant and now it’s in the game.",
  "meaning": "Reconstruct 3D shape or measurements by matching features across overlapping photos.",
  "tags": "",
  "key": "photogrammetry"
 },
 {
  "cat": "Worlds",
  "word": "Environmental storytelling",
  "how": "en-vy-ruhn-MEN-tuhl STOR-ee-tel-ing",
  "joke": "A table set for two. One chair. Forty-seven unopened letters.",
  "meaning": "Let the arrangement of objects and places tell the player what happened without dialogue or a cutscene.",
  "tags": "",
  "key": "environmental-storytelling"
 },
 {
  "cat": "Worlds",
  "word": "Modular kits",
  "how": "MAH-juh-ler kits",
  "joke": "The entire kingdom is six walls in different hats.",
  "meaning": "Build a set of compatible parts like corners, doors and stairs that snap together in many combinations.",
  "tags": "",
  "key": "modular-kits"
 },
 {
  "cat": "Worlds",
  "word": "Procedural foliage",
  "how": "pruh-SEE-jer-uhl FOH-lee-ij",
  "joke": "I planted a forest with a slider. The slider is now at twelve frames per second.",
  "meaning": "Place vegetation using rules for slope, soil, shade and spacing. Try ferns near damp rocks and grass in open light.",
  "tags": "",
  "key": "procedural-foliage"
 },
 {
  "cat": "Worlds",
  "word": "Biome blending",
  "how": "BY-ohm BLEN-ding",
  "joke": "The desert should give us a little notice before it becomes Switzerland.",
  "meaning": "Gradually mix terrain, plants and materials where two environments meet.",
  "tags": "",
  "key": "biome-blending"
 },
 {
  "cat": "Worlds",
  "word": "Terrain erosion",
  "how": "tuh-RAYN ih-ROH-zhuhn",
  "joke": "Make the mountain look like it’s been outside.",
  "meaning": "Shape hills and valleys with the marks left by weathering and moving material, like runoff channels and gravel fans.",
  "tags": "",
  "key": "terrain-erosion"
 },
 {
  "cat": "Worlds",
  "word": "Atmospheric perspective",
  "how": "at-muhs-FEER-ik per-SPEK-tiv",
  "joke": "The mountain is nine miles away and I can count its freckles.",
  "meaning": "Reduce contrast and shift distant colors toward the haze color to show depth.",
  "tags": "",
  "key": "atmospheric-perspective"
 },
 {
  "cat": "Worlds",
  "word": "Desire paths",
  "how": "dih-ZY-er pathz",
  "joke": "The architect designed a beautiful curve. Dave has a train to catch.",
  "meaning": "Worn shortcuts show where people actually walk. Add a dirt track cutting across the lawn between the station and the shops.",
  "tags": "",
  "key": "desire-paths"
 },
 {
  "cat": "Music",
  "word": "Sidechain compression",
  "how": "SYDE-chayn kuhm-PRESH-uhn",
  "joke": "The kick walks in. The bass sucks in its stomach.",
  "meaning": "Use one sound to control a compressor on another. Try lowering the bass briefly with each kick hit.",
  "tags": "",
  "key": "sidechain-compression"
 },
 {
  "cat": "Music",
  "word": "Arpeggiation",
  "how": "ar-pej-ee-AY-shuhn",
  "joke": "A chord, but everyone gets introduced separately.",
  "meaning": "Play the notes of a chord one at a time in a pattern, like C, E, G, E.",
  "tags": "",
  "key": "arpeggiation"
 },
 {
  "cat": "Music",
  "word": "Syncopation",
  "how": "sing-kuh-PAY-shuhn",
  "joke": "The beat is exactly where you left it. The bass has other plans.",
  "meaning": "Accent an unexpected part of the beat or leave a normally strong beat empty.",
  "tags": "",
  "key": "syncopation"
 },
 {
  "cat": "Music",
  "word": "Ostinato",
  "how": "os-tih-NAH-toh",
  "joke": "The pianist knows four notes and the scene is getting very tense.",
  "meaning": "Repeat a short rhythmic or melodic figure while the music around it changes.",
  "tags": "",
  "key": "ostinato"
 },
 {
  "cat": "Music",
  "word": "Polyrhythm",
  "how": "POL-ee-rith-uhm",
  "joke": "My left hand and my right hand have separate managers.",
  "meaning": "Layer different rhythmic divisions over the same span of time, like three evenly spaced claps against two taps.",
  "tags": "",
  "key": "polyrhythm"
 },
 {
  "cat": "Music",
  "word": "Granular synthesis",
  "how": "GRAN-yuh-ler SIN-thuh-sis",
  "joke": "I put a microwave beep in a blender and got the sound of space.",
  "meaning": "Slice a recording into tiny grains, then layer, stretch and rearrange them into a new sound.",
  "tags": "",
  "key": "granular-synthesis"
 },
 {
  "cat": "Music",
  "word": "Harmonic saturation",
  "how": "har-MON-ik sach-uh-RAY-shuhn",
  "joke": "Give the bass a little sunburn.",
  "meaning": "Add controlled distortion that creates extra harmonics, giving a clean sound warmth or grit.",
  "tags": "",
  "key": "harmonic-saturation"
 },
 {
  "cat": "VC",
  "word": "AI",
  "how": "ay EYE",
  "joke": "The first one tells them what we do.",
  "meaning": "Artificial intelligence. Software that can do things like recognize speech, generate text or classify images.",
  "tags": "",
  "key": "ai-take-1"
 },
 {
  "cat": "VC",
  "word": "AI",
  "how": "ay EYE",
  "joke": "The second one tells them we’re a platform.",
  "meaning": "Same two letters. This time they’re on slide four, under a diagram with twelve arrows.",
  "tags": "",
  "key": "ai-take-2"
 },
 {
  "cat": "VC",
  "word": "AI",
  "how": "ay EYE",
  "joke": "The third one summons a partner from Andreessen Horowitz.",
  "meaning": "Still artificial intelligence. You can stop clicking now. The term sheet is printing.",
  "tags": "",
  "key": "ai-take-3"
 },
 {
  "cat": "VC",
  "word": "Defensibility",
  "how": "dih-fen-suh-BIL-uh-tee",
  "joke": "What stops a guy in a hoodie from building this by Thursday?",
  "meaning": "The reasons a competitor would struggle to copy your advantage or win your customers.",
  "tags": "",
  "key": "defensibility"
 },
 {
  "cat": "VC",
  "word": "Agentic",
  "how": "ay-JEN-tik",
  "joke": "It used to be a cron job. We’re raising now.",
  "meaning": "Software that can choose and carry out steps toward a goal. Ask which decisions it actually makes.",
  "tags": "",
  "key": "agentic"
 },
 {
  "cat": "VC",
  "word": "Hypergrowth",
  "how": "HY-per-grohth",
  "joke": "We doubled our users overnight. Welcome, Dad.",
  "meaning": "Very rapid growth sustained over time. Name the metric, starting value and period so people can judge the claim.",
  "tags": "",
  "key": "hypergrowth"
 },
 {
  "cat": "VC",
  "word": "Vertical integration",
  "how": "VUR-tih-kuhl in-tuh-GRAY-shuhn",
  "joke": "We sell fries. We bought the farm. @poteto is nervous.",
  "meaning": "Bring more stages of making or distributing a product under one company’s control.",
  "tags": "",
  "key": "vertical-integration"
 },
 {
  "cat": "VC",
  "word": "Category creation",
  "how": "KAT-uh-gor-ee kree-AY-shuhn",
  "joke": "We are the world leader in browser-based potato pronunciation.",
  "meaning": "Convince buyers that a problem deserves its own class of products and its own budget.",
  "tags": "",
  "key": "category-creation"
 },
 {
  "cat": "VC",
  "word": "Proprietary data moat",
  "how": "pruh-PRY-uh-tair-ee DAY-tuh moht",
  "joke": "Nobody else has 400 hours of me saying “specular occlusion.”",
  "meaning": "A competitive advantage from data you can use to improve the product and rivals would struggle to obtain.",
  "tags": "",
  "key": "proprietary-data-moat"
 },
 {
  "cat": "VC",
  "word": "Founder-market fit",
  "how": "FOWN-der MAR-kit fit",
  "joke": "I’ve been personally inconvenienced by this exact problem since 2009.",
  "meaning": "The founder’s experience, insight or relationships give them an advantage in serving a specific market.",
  "tags": "",
  "key": "founder-market-fit"
 },
 {
  "cat": "VC",
  "word": "Inference economics",
  "how": "IN-fer-uhns ee-kuh-NOM-iks",
  "joke": "Every time someone clicks “free trial” I lose eight dollars.",
  "meaning": "Compare the cost of running a model for a task with the revenue or value that task creates.",
  "tags": "",
  "key": "inference-economics"
 },
 {
  "cat": "VC",
  "word": "Compounding flywheel",
  "how": "kuhm-POWN-ding FLY-weel",
  "joke": "I drew a circle in Keynote and now we have a growth strategy.",
  "meaning": "A feedback loop where each cycle strengthens the next. More sellers attract more buyers, who attract more sellers.",
  "tags": "",
  "key": "compounding-flywheel"
 },
 {
  "cat": "VC",
  "word": "Paradigm shift",
  "how": "PAIR-uh-dyme shift",
  "joke": "We moved the sidebar to the right.",
  "meaning": "A fundamental change in how people think about a problem or get work done.",
  "tags": "",
  "key": "paradigm-shift"
 },
 {
  "cat": "VC",
  "word": "TAM expansion",
  "how": "tam ik-SPAN-shuhn",
  "joke": "We added dark mode, which unlocks the entire night market.",
  "meaning": "Growing the total addressable market by reaching new types of buyers or solving additional problems.",
  "tags": "",
  "key": "tam-expansion"
 },
 {
  "cat": "VC",
  "word": "Pre-revenue",
  "how": "pree REV-uh-noo",
  "joke": "The checkout button opens a calendar.",
  "meaning": "The company hasn’t earned revenue yet. Keep an eye on how long that “pre” has been there.",
  "tags": "",
  "key": "pre-revenue"
 }
];
