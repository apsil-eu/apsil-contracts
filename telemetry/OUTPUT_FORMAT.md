# Format de sortie unifié — `UnifiedTelemetryFrame` v0.4 (`.apreplay` v6)

Ce document décrit le schéma exact des trames unifiées produites par **Apsil Agent** (`schema_version: "0.4"`, format binaire **v6** rétro-compatible en lecture v1..v6, avec encodage binaire natif de `source_status.clock_offset_ms` / `clock_sync_source` en v5, de l'extension qualité OCR/capteur `V06OcrQualityExt` — section `13`, bits `0..5` : `source_status.{is_duplicate_pixel_frame,ocr_pos_ctc_conf,ocr_cam_dir_ctc_conf,cam_dir_glitch_detected}` et `look.{cam_dir_raw,focal_mm}` — en **v6**, ainsi que les champs additifs optionnels `game`, `location.jurisdiction`, `actor.{health_max,oxygen,gravity,pressure}` et `vehicle.{doors_open,gravity_generators,life_support}`).

- **Extensions utilisateur** :
  - Replay binaire : **`.apreplay`** (version **6** ; lecture rétro-compatible **`.apreplay` v1..v6**).
  - Session multi-replay : **`.apsil-session.json`** (`apsil_session/1`).
  - Magic binaire : **`"APREPLAY"`** (`41 50 52 45 50 4C 41 59`, 8 octets ASCII) et blocs **`"CHNK"`**.
- **Format JSON Lines (opt-in)** : `.jsonl`, encodé en **UTF-8 sans BOM**, une trame JSON compacte par ligne (`\n`).
- **Invariance de locale** : tous les nombres flottants utilisent le point décimal (`.`, `CultureInfo.InvariantCulture`) et les valeurs `NaN` / `Infinity` sont converties en `null`.
- **Confidentialité locale & export** : le passphrase gRPC et les tokens ne sont **jamais** écrits dans les fichiers de sortie ni dans les journaux. Par défaut (`SessionRecorderSink`), les fichiers `.apreplay` et `.jsonl` locaux écrivent `identity.client_id = null`, `identity.shard_id = null`, `game.shard_name = null` et remplacent `identity.player_name` par `Output.LocalPlayerAlias` (généré automatiquement au 1er lancement au format tactique neutre `<OTAN>-<2HEX>`, ex. `Echo-4F`, modifiable librement et régénérable). L'export `OcrShareExporter` (`.share.apreplay`) génère un `session_id` aléatoire, replie `clock_offset_ms` dans `timestamp_utc` tronqué à `1 ms` (`fffZ`, `clock_offset_ms = 0.0`, `clock_sync_source = "synced"|"local_utc"`), rebase `monotonic_ms` à `0.0`, met à zéro `ocr_latency_ms` / `ocr_confidence`, quantifie les scores CTC au pas de `0.05` et recalcule `ocr_speed_mps` / `ocr_velocity_mps` uniquement à partir des positions OCR restaurées.
- **Plafond anti-bombe** : **64 Mio** (`67 108 864` octets) maximum sur les payloads décompressés et les fichiers chargés.
- **Schémas JSON associés** :
  - [unified-telemetry-frame-0.4.schema.json](unified-telemetry-frame-0.4.schema.json)
  - [apsil-session-1.schema.json](apsil-session-1.schema.json)
  - [apsil-unified-pack-1.schema.json](apsil-unified-pack-1.schema.json)
  - [parity-vectors.json](parity-vectors.json) (vecteurs synthétiques de parité C# ↔ JS v1..v6)

---

## 1. Structure racine (`UnifiedTelemetryFrame` v0.4)

| Champ JSON | Type | Nullable / Omis | Description & unité |
|---|---|---|---|
| `schema_version` | `string` | Non | `"0.4"` (rétro-compatible `"0.1"`, `"0.2"`, `"0.3"` dans le viewer). |
| `session_id` | `string` | Non | Identifiant unique de la session de capture locale. |
| `frame_seq` | `uint64` | Non | Numéro de trame séquentiel monotone (base 1). |
| `timestamp_utc` | `string` | Non | Horodatage UTC ISO-8601 haute précision (`yyyy-MM-ddTHH:mm:ss.fffffffZ`). |
| `monotonic_ms` | `number` | Non | Temps monotone (`Stopwatch`) en millisecondes depuis le démarrage du pipeline. |
| `grpc_game_time_unix_ms` | `int64` | Oui | Horloge `header.game_time_unix_ms` issue de la dernière trame gRPC (ms Unix). |
| `universe_time_unix_ms` | `int64` | Oui | Horloge `game.debug.universe_time_unix_ms` issue du gRPC si `> 0` (ms Unix univers jeu). |
| `source_status` | `object` | Non | État de santé, latence et synchronisation d'horloge des sources OCR et gRPC. |
| `identity` | `object` | Non | Identité joueur et shard. |
| `game` | `object` | **Omis si vide** *(v0.4)* | Contexte jeu (`state`, `game_mode`, `menu_open`, `shard_name`). |
| `location` | `object` | Non | Localisation hiérarchique, repère 3D, juridiction et coordonnées en mètres. |
| `movement` | `object` | Non | Vecteur vitesse OCR, vitesse gRPC, cap, G-load et état de vol. |
| `look` | `object` | Non | Direction du regard caméra (`CamDir`, angles Euler en degrés) et champ de vision (`FOV`). |
| `actor` | `object` | Non | Locomotion, rôle équipage, vitaux (santé, O₂, rythme cardiaque) et capteurs environnementaux. |
| `vehicle` | `object` | Non | État coque, boucliers, tirs, Quantum Travel, portes et générateurs (gravité / support de vie). |
| `combat` | `object` | Non *(v0.2.4+)* | Compteurs `decoy_count`/`noise_count`, voyants `ann_*`, `master_mode_spooled`, `weapons_*`, `weapon_preset`. |
| `events` | `string[]` | Non | Événements gRPC (`GameEvent.Type`) drainés pour cette trame. |
| `combat_events` | `string[]` | Non *(v0.2.4+)* | Événements combat dérivés par delta (`DECOY_LAUNCHED:N`, `HIT_SHIELD`, `HIT_HULL`, etc.). |

---

## 2. Détail des sous-objets

### 2.1 `source_status`

| Champ | Type | Nullable / Omis | Unité / Valeurs | Description |
|---|---|---|---|---|
| `ocr_ok` | `bool` | Non | `true`/`false` | `true` si l'OCR `r_DisplayInfo` a extrait des données exploitables. |
| `ocr_latency_ms` | `number` | Non | `ms` | Latence de reconnaissance OCR pour cette trame. |
| `ocr_confidence` | `number` | Non | `0.0 .. 1.0` | Score de complétude du parsing des ancres `r_DisplayInfo`. |
| `ocr_outlier_rejected` | `bool` | Non | `true`/`false` | `true` si `PhysicsOutlierFilter` a rejeté un saut de position aberrant. |
| `grpc_connected` | `bool` | Non | `true`/`false` | `true` si un flux gRPC actif a fourni une trame récente. |
| `grpc_seq` | `uint64` | Oui | — | Dernier `header.sequence` gRPC couplé. |
| `grpc_age_ms` | `number` | Oui | `ms` | Âge en millisecondes du dernier paquet gRPC au moment de la fusion (`>= 0`). |
| `clock_offset_ms` | `number` (`float64`) | **Omis si `null`** *(v0.3+ / binaire v5)* | `ms` | Décalage horloge locale → horloge de référence (algorithme de Cristian). Encodé en JSONL et dans le binaire **`.apreplay` v5+** (section `12` `V05ClockExt`, bit `0`, `NullableXorDouble`). Non présent dans les fichiers v1..v4 (`null` à la lecture). |
| `clock_sync_source` | `string` | **Omis si `null`** *(v0.3+ / binaire v5)* | `"none"` \| `"local"` \| `"local_utc"` \| `"synced"` \| `"sntp"` \| `"backend"` \| `"live_ws"` | Source de synchronisation de `clock_offset_ms`. Encodé en JSONL et dans le binaire **`.apreplay` v5+** (section `12` `V05ClockExt`, bit `1`, `NullableString`). Non présent dans les fichiers v1..v4 (`null` à la lecture). |
| `is_duplicate_pixel_frame` | `bool` | **Omis si `null`** *(binaire v6)* | `true` / `false` | *(Étage A, `.apreplay` v6 section `13` bit `0`)* `true` si la capture OCR provient d'un hash pixel ROI strictement dupliqué (permet un sous-pondérage précis dans le spline $SE(3)$ IRLS). |
| `ocr_pos_ctc_conf` | `number` (`float64`) | **Omis si `null`** *(binaire v6)* | `[0.0 .. 1.0]` | *(Étage A, `.apreplay` v6 section `13` bit `1`, `NullableXorDouble`)* Probabilité moyenne CTC par caractère du Mini-CNN pour la ligne position retenue (`float64` normalisée dans `[0.0..1.0]`, pénalisée si réparée). |
| `ocr_cam_dir_ctc_conf` | `number` (`float64`) | **Omis si `null`** *(binaire v6)* | `[0.0 .. 1.0]` | *(Étage A, `.apreplay` v6 section `13` bit `2`, `NullableXorDouble`)* Probabilité moyenne CTC par caractère du Mini-CNN pour la ligne `CamDir` retenue (`float64` normalisée dans `[0.0..1.0]`, pénalisée si réparée). |
| `cam_dir_glitch_detected` | `bool` | **Omis si `null`** *(binaire v6)* | `true` / `false` | *(Étage A, `.apreplay` v6 section `13` bit `3`)* `true` si `CamDirKinematicFilter` a détecté un saut suspect et altéré/maintenu `look.cam_dir` (voir `look.cam_dir_raw`). |

### 2.2 `identity`

| Champ | Type | Nullable | Description |
|---|---|---|---|
| `player_name` | `string` | Oui | Alias local neutre (`Output.LocalPlayerAlias`, indicatif tactique `<OTAN>-<2HEX>` auto-généré au 1er lancement, ex. `Echo-4F`, modifiable librement) sur disque par défaut, ou alias saisi volontairement à l'export (`OcrShareExporter`). |
| `client_id` | `string` | Oui | Identifiant numérique client (`null` sur disque par défaut et dans `.share.apreplay`). |
| `shard_id` | `string` | Oui | Identifiant du shard serveur (`null` sur disque par défaut et dans `.share.apreplay` ; conservé en RAM uniquement pour l'auto-split). |

### 2.3 `game` *(v0.4 — omis du JSON si tous ses champs sont absents)*

| Champ | Type | Nullable | Description |
|---|---|---|---|
| `state` | `string` | Oui | État général de la partie (ex. `IN_GAME`). |
| `game_mode` | `string` | Oui | Mode de jeu (`SC_Default`, `EA_FPSGUNGAME`, `EA_ELIMINATION`, `EA_TEAMELIMINATION`, etc.). |
| `menu_open` | `bool` | Oui | `true` si le menu pause / principal est ouvert. |
| `shard_name` | `string` | Oui | Nom public du shard serveur si exposé. |

### 2.4 `location`

| Champ | Type | Nullable / Omis | Unité / Valeurs | Description |
|---|---|---|---|---|
| `current_location` | `string` | Oui | — | Texte `Current player location` extrait de `r_DisplayInfo`. |
| `planet` | `string` | Oui | — | Nom technique de la planète/lune (`Planet:...`). |
| `planet_status` | `string` | Oui | — | Statut de chargement planète (ex. `Load Complete`). |
| `hierarchy` | `string[]` | Non | — | Hiérarchie gRPC `actor.state.location.hierarchy`. |
| `jurisdiction` | `string` | **Omis si vide** *(v0.4)* | — | Juridiction active (ex. zone UEE / station). |
| `armistice_zone` | `bool` | Oui | `true`/`false` | Indicateur `actor.state.location.armistice_zone`. |
| `world_frame` | `string` | Non | Enum string | Repère actif pour `world_pos_m` (section 3). |
| `world_pos_m` | `Vec3` | Oui | `m` (`{x, y, z}`) | Coordonnées monde normalisées en **mètres**. |
| `world_pos_raw_m` | `Vec3` | **Omis si `null`** *(v0.3+)* | `m` (`{x, y, z}`) | Coordonnée OCR brute avant rejet (émissions outliers uniquement, `.apreplay` v3+ bit `14`). |
| `solar_pos_m` | `Vec3` | Oui | `m` (`{x, y, z}`) | Position inertielle `SOLAR_SYSTEM` (fallback `ROOT`) en **mètres**, filtrée en parallèle. |
| `ship_zone` | `string` | Oui | — | Identifiant de grille vaisseau / station (`Zone: <Ship_ID>`). |
| `ship_local_pos_m` | `Vec3` | Oui | `m` (`{x, y, z}`) | Position locale dans la grille vaisseau / station en **mètres**. |
| `radius_m` | `number` | Oui | `m` | Rayon planétaire (`Radius:`) en mètres. |
| `elevation_m` | `number` | Oui | `m` | Élévation du terrain sous la caméra (`ElevationUnderCam:`) en mètres. |
| `altitude_m` | `number` | Oui | `m` | Altitude caméra/vaisseau (`Altitude`) en mètres. |
| `agl_m` | `number` | Oui | `m` | Hauteur sol calculée (`altitude_m - elevation_m`) ou radar gRPC filtré. |

### 2.5 `movement`

| Champ | Type | Nullable | Unité | Description |
|---|---|---|---|---|
| `ocr_speed_mps` | `number` | Oui | `m/s` | Norme de `ocr_velocity_mps` calculée entre trames valides (`null` si outlier rejeté). |
| `ocr_velocity_mps` | `Vec3` | Oui | `m/s` | Vecteur vitesse $\Delta\vec{p}/\Delta t$ dans le repère actif. |
| `grpc_speed_mps` | `number` | Oui | `m/s` | Vitesse instrumentale `vehicle.state.flight.instruments.speed`. |
| `vertical_speed_mps` | `number` | Oui | `m/s` | Vitesse verticale `vertical_speed_indicator`. |
| `heading_deg` | `number` | Oui | `deg` | Cap magnétique/compas `instruments.heading`. |
| `g_current` | `number` | Oui | `G` | Facteur de charge actuel `g_meter.current`. |
| `boost_engaged` | `bool` | Oui | — | État d'engagement du boost. |
| `boost_reserves` | `number` | Oui | `0.0 .. 1.0` | Réserves de boost restantes. |
| `ifcs_coupled` | `bool` | Oui | — | État couplé/découplé (`ifcs_coupled.active`). |
| `is_landed` | `bool` | Oui | — | Indicateur posé au sol (`flight.state.is_landed`). |
| `gear` | `string` | Oui | — | État du train d'atterrissage. |
| `vtol` | `string` | Oui | — | État VTOL. |

### 2.6 `look`

| Champ | Type | Nullable | Unité | Description |
|---|---|---|---|---|
| `cam_dir` | `Vec3` | Oui | `deg` (`{x, y, z}` ∈ `[-180, +180]`) | Direction du regard `CamDir` extraite de `r_DisplayInfo` en **angles d'Euler en degrés** `{x, y, z}` dans `[-180, +180]` (rotation caméra pitch / roll / yaw selon convention `r_DisplayInfo`). |
| `fov_deg` | `number` | Oui | `deg` | Champ de vision caméra (`FOV:`). |
| `cam_dir_raw` | `Vec3` | **Omis si `null`** *(binaire v6)* | `deg` (`{x, y, z}` ∈ `[-180, +180]`) | *(Étage A, `.apreplay` v6 section `13` bit `4`, `NullableVec3`)* Mesure brute `CamDir` (angles d'Euler en degrés `{x, y, z}` ∈ `[-180, +180]`) émise uniquement lorsque `cam_dir_glitch_detected = true`, pour récupération non-causale dans `replay-core`. |
| `focal_mm` | `number` | **Omis si `null`** *(binaire v6)* | `mm` | *(Étage A, `.apreplay` v6 section `13` bit `5`, `NullableXorDouble`)* Focale caméra (`Focal:`) extraite de `r_DisplayInfo` lorsque présente. |

### 2.7 `actor`

| Champ | Type | Nullable / Omis | Unité | Description |
|---|---|---|---|---|
| `locomotion` | `string` | Oui | — | État locomotion (`ON_FOOT`, `SEATED`, `EVA`, etc.). |
| `crew_role` | `string` | Oui | — | Rôle équipage (`PILOT`, `GUNNER`, `CREW`, etc.). |
| `seat_name` | `string` | Oui | — | Nom technique du siège occupé. |
| `operator_mode` | `string` | Oui | — | Mode opérateur (`COMBAT`, `QUANTUM_NAVIGATION`, etc.). |
| `health` | `number` | Oui | `0 .. 100` | Santé actuelle (`actor.vitals.health.current`). |
| `health_max` | `number` | **Omis si `null`** *(v0.4)* | `> 0` | Santé maximale (`actor.vitals.health.max`). |
| `oxygen` | `number` | **Omis si `null`** *(v0.4)* | `0.0 .. 1.0` | Niveau d'oxygène combinaison / réserve. |
| `heart_rate` | `number` | Oui | `bpm` | Rythme cardiaque (`actor.vitals.heart_rate`). |
| `external_temp_c` | `number` | Oui | `°C` | Température externe (`actor.environment.external_temperature`). |
| `breathable` | `bool` | Oui | — | Atmosphère respirable (`actor.environment.breathable_atmosphere`). |
| `gravity` | `number` | **Omis si `null`** *(v0.4)* | `G` | Gravité locale ressentie (`actor.environment.gravity`). |
| `pressure` | `number` | **Omis si `null`** *(v0.4)* | `atm` | Pression atmosphérique locale (`actor.environment.pressure`). |

### 2.8 `vehicle`

| Champ | Type | Nullable / Omis | Unité | Description |
|---|---|---|---|---|
| `name` | `string` | Oui | — | Nom du vaisseau (`vehicle.state.name`). |
| `class_name` | `string` | Oui | — | Classe technique (ex. `ANVL_Hornet_F7A_Mk2`). |
| `type` | `string` | Oui | — | Type de véhicule (`VEHICLE_TYPE_SPACESHIP`, etc.). |
| `master_mode` | `string` | Oui | — | Master Mode (`SCM`, `NAVIGATION`, etc.). |
| `health` | `number` | Oui | `0.0 .. 1.0` | Intégrité coque normalisée. |
| `shield_level` | `number` | Oui | `0.0 .. 1.0` | Niveau global de boucliers. |
| `shield_faces` | `number[]` | Non | `0.0 .. 1.0` | Niveaux par face de bouclier. |
| `gunfire` | `number` | Oui | `0.0 .. 1.0` | Signal de tir `force_feedback.gunfire`. |
| `qt_state` | `string` | Oui | — | État Quantum Travel (`IDLE`, `ALIGNING`, `TRAVELING`, `COOLDOWN`). |
| `qt_destination` | `string` | Oui | — | Destination Quantum sélectionnée. |
| `doors_open` | `string` | **Omis si vide** *(v0.4)* | — | État global des portes / sas du véhicule. |
| `gravity_generators` | `bool` | **Omis si `null`** *(v0.4)* | — | État des générateurs de gravité internes. |
| `life_support` | `bool` | **Omis si `null`** *(v0.4)* | — | État du système de support de vie interne. |

### 2.9 `combat` *(v0.2.4+ / binaire v2+)*

| Champ | Type | Nullable | Description |
|---|---|---|---|
| `decoy_count` | `int32` | Oui | Nombre de leurres (decoys) restants. |
| `noise_count` | `int32` | Oui | Nombre de contre-mesures noise restantes. |
| `ann_hit` | `string` | Oui | État voyant `HIT`. |
| `ann_misl` | `string` | Oui | État voyant `MISL` (verrouillage / missile entrant). |
| `ann_radr` | `string` | Oui | État voyant `RADR` (verrouillage radar). |
| `ann_prox` | `string` | Oui | État voyant `PROX` (alerte proximité). |
| `ann_shld` | `string` | Oui | État voyant `SHLD`. |
| `ann_wpn` | `string` | Oui | État voyant `WPN`. |
| `ann_thr` | `string` | Oui | État voyant `THR`. |
| `master_mode_spooled` | `bool` | Oui | État d'armement / spool du Master Mode. |
| `weapons_total` | `int32` | Oui | Nombre total d'armes détectées. |
| `weapons_powered` | `int32` | Oui | Nombre d'armes alimentées. |
| `weapons_ready` | `int32` | Oui | Nombre d'armes prêtes à tirer. |
| `weapon_preset` | `string` | Oui | Preset d'armement actif. |

---

## 3. Hiérarchie des repères 3D & normalisation

Toutes les coordonnées `world_pos_m` et `ship_local_pos_m` sont normalisées en **mètres** (`m`).

| `world_frame` | Source `r_DisplayInfo` | Unité native → JSON | Précision | Usage |
|---|---|---|---|---|
| `PLANET_FIXED` | `CamPos Planet Zone: X Y Z` | `m` → `m` | `~0,000001 m` | Combat atmosphérique, repère planète fixe |
| `PLANET_COARSE` | `Zone: <planet> Pos: Xkm Ykm Zkm` | `km * 1000` → `m` | `~10 cm` | Secours si `CamPos Planet Zone` absent |
| `SOLAR_SYSTEM` | `Zone: SolarSystem_<id> Pos: ...km` | `km * 1000` → `m` | `~10 cm` | Combat spatial & replay d'escadrille |
| `ROOT` | `Zone: Root Pos: ...km` | `km * 1000` → `m` | `~10 cm` | Fallback système si `SolarSystem` absent |
| `NONE` | Aucune ancre monde valide | `null` | — | Trame dégradée sans position monde |

Les règles de filtrage physique (`PhysicsOutlierFilter` : compatibilité des repères, réparation de sign-flip mono-axe, plafond `1e12 m` solaire, porte dynamique `g_current`, filtrage parallèle `solar_pos_m` et `ship_local_pos_m`, resynchronisation après `5` rejets consécutifs) restent identiques et sont étendues côté viewer hybride avec `prevSpeed` OCR et désactivation de l'étape 4b hors gRPC.

---

## 4. Exemple synthétique de trame v0.4 (100 % anonymisée)

```json
{
  "schema_version": "0.4",
  "session_id": "20261223T000000Z-synth001",
  "frame_seq": 42,
  "timestamp_utc": "2026-12-23T00:00:01.4000000Z",
  "monotonic_ms": 1400.123,
  "grpc_game_time_unix_ms": 1797984001400,
  "universe_time_unix_ms": 32245525614829,
  "source_status": {
    "ocr_ok": true,
    "ocr_latency_ms": 22.4,
    "ocr_confidence": 1.0,
    "ocr_outlier_rejected": false,
    "grpc_connected": true,
    "grpc_seq": 832,
    "grpc_age_ms": 14.2,
    "clock_offset_ms": 1.85,
    "clock_sync_source": "backend",
    "is_duplicate_pixel_frame": false,
    "ocr_pos_ctc_conf": 0.96,
    "ocr_cam_dir_ctc_conf": 0.92,
    "cam_dir_glitch_detected": false
  },
  "identity": {
    "player_name": "Pilot-Alpha",
    "client_id": "100000000001",
    "shard_id": "synth_shard_01"
  },
  "game": {
    "state": "IN_GAME",
    "game_mode": "SC_Default",
    "menu_open": false,
    "shard_name": "SYNTH-EU-01"
  },
  "location": {
    "current_location": "SynthPlanetA",
    "planet": "synthplaneta",
    "planet_status": "Load Complete",
    "hierarchy": ["SynthSystem", "SynthStar", "SynthPlanetA"],
    "jurisdiction": "UEE_Synth",
    "armistice_zone": false,
    "world_frame": "PLANET_FIXED",
    "world_pos_m": { "x": -811597.5, "y": 578733.5, "z": -103952.3 },
    "solar_pos_m": { "x": 20243760300.0, "y": 33468394580.0, "z": -17085687.0 },
    "ship_zone": "ANVL_Hornet_F7A_Mk2_100000000001",
    "ship_local_pos_m": { "x": 0.0, "y": 5.06, "z": 0.47 },
    "radius_m": 1000000.0,
    "elevation_m": 682.5,
    "altitude_m": 1529.6,
    "agl_m": 847.1
  },
  "movement": {
    "ocr_speed_mps": 148.2,
    "ocr_velocity_mps": { "x": 110.4, "y": -98.1, "z": 4.2 },
    "grpc_speed_mps": 148.5,
    "vertical_speed_mps": 1.25,
    "heading_deg": 177.13,
    "g_current": 1.42,
    "boost_engaged": false,
    "boost_reserves": 1.0,
    "ifcs_coupled": true,
    "is_landed": false,
    "gear": "VEHICLE_COMPONENT_DEPLOYMENT_STATE_RETRACTED",
    "vtol": "VEHICLE_COMPONENT_DEPLOYMENT_STATE_RETRACTED"
  },
  "look": {
    "cam_dir": { "x": 12.4, "y": 2.1, "z": -45.8 },
    "fov_deg": 71.0,
    "focal_mm": 24.5
  },
  "actor": {
    "locomotion": "ACTOR_LOCOMOTION_STATE_SEATED",
    "crew_role": "ACTOR_CREW_ROLE_PILOT",
    "seat_name": "ANVL_Hornet_Seat_Pilot_100000000002",
    "operator_mode": "ACTOR_OPERATOR_MODE_COMBAT",
    "health": 100.0,
    "health_max": 100.0,
    "oxygen": 1.0,
    "heart_rate": 64.5,
    "external_temp_c": 21.0,
    "breathable": true,
    "gravity": 1.0,
    "pressure": 1.0
  },
  "vehicle": {
    "name": "Hornet F7A Mk II",
    "class_name": "ANVL_Hornet_F7A_Mk2",
    "type": "VEHICLE_TYPE_SPACESHIP",
    "master_mode": "VEHICLE_MASTER_MODE_SCM",
    "health": 0.99,
    "shield_level": 1.0,
    "shield_faces": [1.0, 1.0],
    "gunfire": 0.0,
    "qt_state": "QUANTUM_TRAVEL_STATE_IDLE",
    "qt_destination": null,
    "doors_open": "CLOSED",
    "gravity_generators": true,
    "life_support": true
  },
  "combat": {
    "decoy_count": 16,
    "noise_count": 8,
    "ann_hit": "OFF",
    "ann_misl": "OFF",
    "ann_radr": "OFF",
    "ann_prox": "OFF",
    "ann_shld": "OFF",
    "ann_wpn": "ON",
    "ann_thr": "OFF",
    "master_mode_spooled": true,
    "weapons_total": 4,
    "weapons_powered": 4,
    "weapons_ready": 4,
    "weapon_preset": "DEFAULT"
  },
  "events": ["GAME_EVENT_TYPE_ACTOR_ENTER_SEAT"],
  "combat_events": []
}
```

---

## 5. Format binaire delta compressé `.apreplay` v6 (lecture rétro-compatible v1..v6)

Implémenté côté agent par `BinaryDeltaReplaySink` / `BinaryDeltaReplayReader` (**.NET 10 LTS**, `DeflateStream`) et côté viewer par le décodeur binaire `replay-core` (`DecompressionStream`, lecture intégrale rétro-compatible v1..v6).

> **Alignement v6** : la cible d'écriture courante est **`.apreplay` version 6** (`schema_version: "0.4"`, magic `"APREPLAY"`, section `12` `V05ClockExt` pour `clock_offset_ms` / `clock_sync_source`, section `13` `V06OcrQualityExt` pour la qualité OCR et la récupération `cam_dir_raw`). Les versions binaires v1..v5 restent lisibles de façon transparente avec le magic `"APREPLAY"`.

### 5.1 En-tête de fichier (16 octets, Little-Endian)

| Offset | Taille | Type | Valeur / Description |
|---|---|---|---|
| `0` | 8 | `char[8]` ASCII | Magic **`"APREPLAY"`** (`41 50 52 45 50 4C 41 59`) |
| `8` | 2 | `uint16` | Version du format = **`6`** en écriture (lecture rétro-compatible `1`, `2`, `3`, `4`, `5`, `6`) |
| `10` | 2 | `uint16` | Flags : bit `0` (`0x0001`) = compression `Deflate` par défaut ; bits `1..15` = `0` |
| `12` | 4 | `uint32` | `KeyframeInterval` (défaut `60`, borné `1..65535`) |

### 5.2 Framing par blocs `"CHNK"` (15 octets + payload, résilient aux crashs)

| Offset | Taille | Type | Description |
|---|---|---|---|
| `0` | 4 | `uint32` | Magic bloc `0x4B4E4843` (`"CHNK"` en Little-Endian) |
| `4` | 1 | `byte` | Flags bloc : bit `0` (`0x01`) = payload compressé `DeflateStream` ; `0x00` = brut |
| `5` | 2 | `uint16` | `FrameCount` (`>= 1`) |
| `7` | 4 | `uint32` | `UncompressedPayloadBytes` (**plafond anti-bombe : 64 Mio = `67 108 864` octets**) |
| `11` | 4 | `uint32` | `StoredPayloadBytes` |
| `15` | `StoredPayloadBytes` | `byte[]` | Octets du bloc |

La trame `0` de chaque bloc est toujours une **Keyframe** (`0x01`) réinitialisant l'état de référence à une `UnifiedTelemetryFrame` vide ; les trames `1..N-1` sont des **Delta** (`0x02`).

### 5.3 Encodage delta par trame (`SectionMask` `uint16`, bits `0..13`)

| Bit `SectionMask` | Introduit | Section | Détail du masque interne & codage |
|---|---|---|---|
| `0` | v1 | **Root** | `uint8` mask (7 bits) : `SchemaVersion`, `SessionId`, `FrameSeq` (ZigZag varint delta), `TimestampUtc` (`0x01` + delta ticks ISO ou `0x00` + string), `MonotonicMs` (`XorDouble`), `GrpcGameTimeUnixMs`, `UniverseTimeUnixMs`. |
| `1` | v1 | **`source_status`** | `uint8 presence` + `uint8` mask (7 bits) : `OcrOk`, `OcrLatencyMs`, `OcrConfidence`, `OcrOutlierRejected`, `GrpcConnected`, `GrpcSeq`, `GrpcAgeMs`. *(Inchangé en v1..v6 pour préserver la lecture agnostique ; les champs d'horloge v5 et de qualité OCR v6 sont encodés dans les sections `12` et `13` ci-dessous.)* |
| `2` | v1 | **`identity`** | `uint8 presence` + `uint8` mask (3 bits) : `PlayerName`, `ClientId`, `ShardId`. |
| `3` | v1 / **v3** | **`location`** | `uint8 presence` + `uint16` mask (**15 bits** `0..14`) : `0..13` identiques v1 (`CurrentLocation`, `Planet`, `PlanetStatus`, `Hierarchy`, `ArmisticeZone`, `WorldFrame`, `WorldPosM`, `SolarPosM`, `ShipZone`, `ShipLocalPosM`, `RadiusM`, `ElevationM`, `AltitudeM`, `AglM`) + **bit `14` *(v3+)* = `WorldPosRawM` (`Vec3?`)**. |
| `4` | v1 | **`movement`** | `uint8 presence` + `uint16` mask (12 bits) : `OcrSpeedMps`, `OcrVelocityMps`, `GrpcSpeedMps`, `VerticalSpeedMps`, `HeadingDeg`, `GCurrent`, `BoostEngaged`, `BoostReserves`, `IfcsCoupled`, `IsLanded`, `Gear`, `Vtol`. |
| `5` | v1 | **`look`** | `uint8 presence` + `uint8` mask (2 bits) : `CamDir` (angles Euler degrés `{x, y, z}` ∈ `[-180, +180]`), `FovDeg`. |
| `6` | v1 | **`actor`** | `uint8 presence` + `uint8` mask (8 bits) : `Locomotion`, `CrewRole`, `SeatName`, `OperatorMode`, `Health`, `HeartRate`, `ExternalTempC`, `Breathable`. |
| `7` | v1 | **`vehicle`** | `uint8 presence` + `uint16` mask (10 bits) : `Name`, `ClassName`, `Type`, `MasterMode`, `Health`, `ShieldLevel`, `ShieldFaces`, `Gunfire`, `QtState`, `QtDestination`. |
| `8` | v1 | **`events`** | `UVarint` + chaînes UTF-8 (omis si identique à la trame précédente). |
| `9` | **v2** | **`combat`** | `uint8 presence` + `uint16` mask (**14 bits** `0..13`) : `DecoyCount`, `NoiseCount`, `AnnHit`, `AnnMisl`, `AnnRadr`, `AnnProx`, `AnnShld`, `AnnWpn`, `AnnThr`, `MasterModeSpooled`, `WeaponsTotal`, `WeaponsPowered`, `WeaponsReady`, `WeaponPreset`. |
| `10` | **v2** | **`combat_events`** | `UVarint` + chaînes UTF-8 (omis si identique à la trame précédente). |
| `11` | **v4** | **`V04Ext`** | `uint16` mask (**12 bits** `0..11`) : `0: Game.State`, `1: Game.GameMode`, `2: Game.MenuOpen`, `3: Game.ShardName`, `4: Location.Jurisdiction`, `5: Actor.Gravity`, `6: Actor.Pressure`, `7: Actor.Oxygen`, `8: Actor.HealthMax`, `9: Vehicle.DoorsOpen`, `10: Vehicle.GravityGenerators`, `11: Vehicle.LifeSupport`. |
| `12` | **v5** | **`V05ClockExt`** | `uint8` mask (**2 bits** `0..1`, bits `2..7 = 0`) : `0: SourceStatus.ClockOffsetMs` (`NullableXorDouble`, prédicteur `LastClockOffsetMs` réinitialisé à `0.0` sur chaque Keyframe), `1: SourceStatus.ClockSyncSource` (`NullableString` UTF-8 : `"none"`, `"local"`, `"sntp"`, `"backend"`, `"live_ws"`). Si `(v05Mask & 0x03) != 0` et `frame.SourceStatus == null`, instancier un `SourceStatusSection` par défaut. Omis (`sectionMask` bit `12 = 0`) si inchangé ou si les deux champs sont `null` (zéro surcoût). |
| `13` | **v6** | **`V06OcrQualityExt`** | `uint8` mask (**6 bits** `0..5`, bits `6..7 = 0`) : `0: SourceStatus.IsDuplicatePixelFrame` (`bool`), `1: SourceStatus.OcrPosCtcConf` (`NullableXorDouble`, `float64` dans `[0.0..1.0]`), `2: SourceStatus.OcrCamDirCtcConf` (`NullableXorDouble`, `float64` dans `[0.0..1.0]`), `3: SourceStatus.CamDirGlitchDetected` (`bool`), `4: Look.CamDirRaw` (`NullableVec3`, angles Euler degrés `{x, y, z}` ∈ `[-180, +180]`), `5: Look.FocalMm` (`NullableXorDouble`, `mm`). Prédicteurs réinitialisés sur chaque Keyframe ; section omise (`sectionMask` bit `13 = 0`) si inchangée ou si tous les champs sont `null`. |

**Garantie de rétro-compatibilité v1..v6** : aucune section existante (`0..12`) ne change de largeur de masque ni d'encodage binaire. Le décodeur `DecodeFrame` reste strictement agnostique à la version (les fichiers v1..v5 ont toujours le bit `13` de `SectionMask` à `0`) ; la borne supérieure acceptée dans l'en-tête est **`6`** (`1 <= version <= 6`).

**Primitives binaires** : `UVarint` / `ZigZagVarint` (LEB128), `XorDouble(cur, prev)` (XOR 64 bits IEEE-754 bit-à-bit exact incluant `NaN`), `NullableXorDouble` & `Vec3?` (marqueur `0x00` = `null` sans écraser le dernier prédicteur non-null du bloc).

---

## 6. Architecture `ITelemetrySink` & frontières `public-local` / `full-lab`

```csharp
public interface ITelemetrySink : IDisposable
{
    void OnFrame(UnifiedTelemetryFrame frame);
    void Flush();
}
```

- **Sinks & modules locaux en `public-local`** : les sinks de base (`JsonlFileSink`, `BinaryDeltaReplaySink`, `CompositeSink`, `DiagnosticMetricsSink`, `InMemoryRingSink`) ainsi que les modules passifs locaux autorisés (`OcrShareExporter` — zéro octet gRPC —, `SoloHud` et `Audio` avec `Enabled = false` par défaut) vivent dans `apsil-agent/src/`.
- **Frontière `DebriefShare` (`D-PUB-02`)** :
  - L'**exportateur** `DebriefShare` et l'**endpoint d'émission de certificats** `POST /auth/share-key-cert` vivent exclusivement en **`restricted/` / `full-lab`** et sont **strictement absents des builds `public-local`** et des miroirs publics.
  - Les **3 schémas JSON** (`debrief/apsil_share_manifest.schema.json`, `debrief/apsil_install_cert.schema.json`, `debrief/apsil_debrief_package.schema.json`) et le **vérificateur client** (`packages/replay-core/app/debrief-share.js`) sont **publics à des fins d'auditabilité mais cryptographiquement verrouillés (`PINNED_ROOT_KEYS = []`)** tant qu'aucun accord écrit RSI n'est reçu.
- **Extensions temps réel** : le relais live `apsil.live.v1` et l'upload 30 Hz vivent exclusivement dans `restricted/` (injectés par `IAgentExtension` uniquement sous `-Profile full-lab`, soumis à accord écrit RSI).
