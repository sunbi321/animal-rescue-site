CREATE TABLE IF NOT EXISTS release (id INTEGER PRIMARY KEY CHECK(id=1), revision INTEGER NOT NULL, manifest TEXT NOT NULL CHECK(json_valid(manifest)));
INSERT OR IGNORE INTO release (id, revision, manifest) VALUES (1,1,'{"app_name":"ZooPuzzle","latest_version":"1.41.05","min_supported_android_build":54,"min_supported_ios_build":240,"admob_mode":"live","maintenance":false,"maintenance_message_ko":"더 쾌적한 플레이를 위해 잠시 점검 중이에요. 잠시 후 다시 접속해 주세요!","maintenance_message_en":"Server maintenance in progress. Please check back shortly!","maintenance_message_ja":"現在メンテナンス中です。しばらくしてからもう一度お試しください。","store_urls":{"android":"https://play.google.com/store/apps/details?id=com.toruyoshida.ZooPuzzle","ios":"https://apps.apple.com/app/id6759999423","pc":"https://zoopuzzle.nyanko.world"},"updated_at":"2026-12-07T09:00:00Z"}');
UPDATE release
SET manifest = json_set(manifest, '$.admob_mode', 'live', '$.updated_at', strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    revision = revision + 1
WHERE id = 1 AND json_type(manifest, '$.admob_mode') IS NULL;
