package dev.tarn

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.json.JSONArray
import org.json.JSONObject
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class UpdatesTest {
    @Test fun acceptsOnlyTarnProductionAssetNames() {
        assertTrue(isTarnReleaseAsset("Tarn-2.0.0.apk"))
        assertFalse(isTarnReleaseAsset("app-release.apk"))
        assertFalse(isTarnReleaseAsset("Tarn-dev.apk"))
        assertFalse(isTarnReleaseAsset("Tarn-ci-2.0.0.apk"))
    }

    private fun release(tag: String, version: String, preview: Boolean = false, draft: Boolean = false, name: String = "Tarn-$version.apk") =
        JSONObject().put("tag_name", tag).put("draft", draft).put("prerelease", preview)
            .put("assets", JSONArray().put(JSONObject().put("name", name).put("state", "uploaded").put("size", 100)
                .put("browser_download_url", "https://github.com/alexx2k/Tarn/releases/download/$tag/$name")))

    @Test fun selectsLatestStableAndroidAcrossPlatformReleases() {
        val rows = JSONArray().put(release("desktop-v9.0.0", "9.0.0"))
            .put(release("webos-v8.0.0", "8.0.0"))
            .put(release("android-v2.9.0", "2.9.0", preview = true))
            .put(release("2.0.0", "2.0.0"))
            .put(release("android-v2.10.0", "2.10.0"))
            .put(release("android-v2.2.0", "2.2.0"))
            .put(release("android-v3.0.0", "3.0.0", draft = true))
            .put(release("android-v4.0.0", "4.0.0", name = "Tarn-ci-4.0.0.apk"))
        assertEquals("2.10.0", newestAndroidRelease(rows)?.version)
        assertNull(newestAndroidRelease(JSONArray().put(release("desktop-v1.0.0", "1.0.0"))))
    }

    @Test fun comparesVersionsByNumber() {
        assertTrue(newerVersion("1.1", "1.0"))
        assertTrue(newerVersion("1.10", "1.9"))
        assertTrue(newerVersion("2", "1.9.9"))
        assertTrue(newerVersion("1.2.1", "1.2"))
        assertTrue(newerVersion("1.3.0", "1.2.9"))
        assertFalse(newerVersion("1.0", "1.0"))
        assertFalse(newerVersion("1.0", "1.0.1"))
        assertFalse(newerVersion("1.0.0", "1.0"))
        assertFalse(newerVersion("1.2", "1.2.0"))
    }
}
