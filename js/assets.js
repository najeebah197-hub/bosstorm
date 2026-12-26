// Gambar watak, raksasa dan arena (fail dalam folder img/)
window.ASET = { meta: {
  boy: {"idle":[1.023,47.8,0.502],"run":[1.048,52.2,0.277],"atk":[1.187,54.7,1.132],"down":[0.553,50.0,1.61]},
  boy1: {"idle":[1.028,49.0,0.494],"run":[1.032,50.1,0.306],"atk":[1.211,49.8,0.995],"down":[0.514,50.0,1.752]},
  boy2: {"idle":[1.039,51.9,0.495],"run":[1.036,52.1,0.356],"atk":[1.21,50.9,0.966],"down":[0.434,50.0,1.902]},
  boy3: {"idle":[1.0,52.7,0.507],"run":[1.002,42.2,0.389],"atk":[1.007,48.8,0.773],"down":[0.439,50.0,1.549]},
  boy4: {"idle":[1.033,49.8,0.526],"run":[1.032,49.6,0.353],"atk":[1.148,60.4,0.798],"down":[0.409,50.0,5.277]},
  girl: {"idle":[1.018,47.4,0.483],"run":[1.018,55.6,0.323],"atk":[1.124,50.8,0.857],"down":[0.444,50.0,1.972]},
  girl1: {"idle":[1.042,49.2,0.472],"run":[1.04,55.3,0.316],"atk":[1.13,52.6,0.888],"down":[0.431,50.0,2.051]},
  girl2: {"idle":[1.05,51.3,0.521],"run":[1.052,55.7,0.341],"atk":[1.329,50.3,0.86],"down":[0.394,50.0,1.837]},
  girl3: {"idle":[1.043,52.7,0.501],"run":[1.033,54.8,0.338],"atk":[1.252,50.7,0.82],"down":[0.431,50.0,1.909]},
  girl4: {"idle":[1.03,49.7,0.482],"run":[1.027,49.5,0.278],"atk":[1.13,50.7,0.945],"down":[0.402,50.0,5.449]},
  boss: {"idle":[1.01,49.6,0.637],"run":[1.02,49.2,0.294],"atk":[1.203,54.2,1.061],"down":[0.603,50.0,1.833]}
} };
["arena", "boy_idle", "boy_run", "boy_atk", "boy_down", "boy1_idle", "boy1_run", "boy1_atk", "boy1_down", "boy2_idle", "boy2_run", "boy2_atk", "boy2_down", "boy3_idle", "boy3_run", "boy3_atk", "boy3_down", "boy4_idle", "boy4_run", "boy4_atk", "boy4_down", "girl_idle", "girl_run", "girl_atk", "girl_down", "girl1_idle", "girl1_run", "girl1_atk", "girl1_down", "girl2_idle", "girl2_run", "girl2_atk", "girl2_down", "girl3_idle", "girl3_run", "girl3_atk", "girl3_down", "girl4_idle", "girl4_run", "girl4_atk", "girl4_down", "boss_idle", "boss_run", "boss_atk", "boss_down"].forEach(k => {
  ASET[k] = 'img/' + k + '.webp';
  new Image().src = ASET[k];   // pramuat supaya animasi tidak berkelip
});
