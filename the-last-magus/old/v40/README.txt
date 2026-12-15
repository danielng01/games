MAGUS 40 / Редактор
Разархивирай всичко. С Python 3 стартирай start.bat или python start.py.
Остави прозореца отворен. Играта е в index.html на същия адрес.
В 3D избирай платформи, балкони и мостове с ляв бутон. Влачи за преместване, Shift за Y, Alt за размер. Десен бутон върти, колелото приближава. При застъпване избери от списъка.
За височина използвай Y. В 3D избери обект от списъка или натисни Фокус след зареждане.
Тест зарежда черновата. Изтегли level.json и замени файла до index.html за игра извън редактора.
Върни оригинала зарежда файла от сървъра при последното отваряне. Пази ZIP като резервно копие.
Формат на редовете в route, extras и planks [X, S, ширина, дълбочина, Y], S = -Z.
Индексите започват от 0. ramps свързва i с i+1. extraFrom сочи към основния маршрут.
hidden сочи към extras. shrines, gusts, blades, sliders и sentries сочат към route.
Основният маршрут е с 35 позиции и 6 етажа. Началото и порталът са фиксирани.
Стената за паркур, околният град и част от декора са програмирани в index.html.
Провери скоковете след преместване. Редакторът не гарантира проходимост.

При влачене се движи контурът. При отпускане сцената се зарежда отново с промените. Стартът и порталът са фиксирани по позиция.
В ../models/ играта зарежда Seal.glb, Rotor.glb и Relic.glb. За промени използвай статичен GLB без компресия, с плътни цветове и запазен център. Запази реда на частите за светенето и анимацията.
Platform, Bridge, Slider и Tower използват JS за променливи размери. Стражът използва Actor.js за анимация. Техните GLB са статични копия за Blender. Декорът на фона остава в index.html.
Героят се зарежда от ../Magus.glb. Запази структурата на папките. За PHP стартирай php -S localhost:8191 от папката с Magus.glb и отвори http://localhost:8191/v40/editor.html

Общата папка models/ е до папките на версиите, а не вътре в тях.

Shared decorative geometry: ../models/details/ (PlatformDetails, TowerDetails, WallDetails, VistaDetails, GardenDetails). PlatformDetails is shared by game and live editor.

Sword.glb and Scabbard.glb are loaded from ../models/. Preserve origin and local -Z blade direction. Sword.js contains procedural fallback and guard sword. Export uncompressed GLB with float positions, normals and optional RGB float vertex colors.

V32 WebGPU migration (experimental)
Open /v32/index.html on localhost in Chrome/Edge with hardware acceleration enabled.
Three.js r180 is loaded from jsDelivr; internet required. Keep Magus.glb in the parent directory (not included in original archive).
Bottom-right label identifies the initialized backend. Original WebGL version: /v32/webgl.html.
Custom GLSL materials migrated to TSL; original cinematic HDR/bloom and cloth rim shader are not retained. Water/portal are approximations. Game simulation remains CPU-side.
JavaScript syntax checked only; actual browser/GPU rendering not tested.

V33: default performance mode; ?quality=ultra restores expensive city geometry, shadows and render scale.

V34: WebGPU cinematic grading, weathered stone shader, variable roughness, stronger normal maps, vignette and optional bloom. No scene geometry changes.
?fx=lite disables bloom; ?fx=off disables postprocessing. Default is cinema. Editor uses direct rendering.
Browser/GPU execution not tested; direct rendering fallback included.

V40: index.html -> WebGL; webgpu.html -> WebGPU. F3 toggles benchmark; ?benchmark shows it immediately; ?benchmark&fixed=1 disables adaptive resolution. CPU draw is submission time, not GPU time.
