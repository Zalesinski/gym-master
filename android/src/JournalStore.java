package app.gymmaster.journal;

import android.content.Context;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteOpenHelper;
import android.webkit.JavascriptInterface;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** SQLite transactions pair the current draft with any newly completed or corrected workout. */
public final class JournalStore extends SQLiteOpenHelper {
    JournalStore(Context context) {
        super(context, "gym-master.db", null, 1);
    }
    @Override public void onCreate(SQLiteDatabase db) {
        db.execSQL("CREATE TABLE current_state (id INTEGER PRIMARY KEY, payload TEXT NOT NULL)");
        db.execSQL("CREATE TABLE workouts (id TEXT PRIMARY KEY, started INTEGER NOT NULL, payload TEXT NOT NULL)");
    }
    @Override public void onUpgrade(SQLiteDatabase db, int oldVersion, int newVersion) {
        throw new IllegalStateException("Migration required");
    }
    @JavascriptInterface public synchronized String load() {
        try {
            SQLiteDatabase db = getReadableDatabase();
            JSONObject state;
            try (Cursor c = db.rawQuery("SELECT payload FROM current_state WHERE id=1", null)) {
                if (!c.moveToFirst()) return "";
                state = new JSONObject(c.getString(0));
            }
            JSONArray workouts = new JSONArray();
            try (Cursor c = db.rawQuery("SELECT payload FROM workouts ORDER BY started DESC", null)) {
                while (c.moveToNext()) workouts.put(new JSONObject(c.getString(0)));
            }
            state.put("sessions", workouts);
            return state.toString();
        } catch (JSONException | RuntimeException e) {
            return "{\"version\":-1}"; // Fail closed rather than replacing an unreadable journal.
        }
    }
    @JavascriptInterface public synchronized boolean save(String current, String session) {
        try {
            if (new JSONObject(current).getInt("version") != 1) return false;
            SQLiteDatabase db = getWritableDatabase();
            db.beginTransaction();
            try {
                db.execSQL("INSERT OR REPLACE INTO current_state VALUES (1, ?)",new Object[]{current});
                if (!session.isEmpty()) {
                    JSONObject row = new JSONObject(session);
                    db.execSQL("INSERT OR REPLACE INTO workouts VALUES (?, ?, ?)",
                        new Object[]{row.getString("id"), row.getLong("start"), session});
                }
                db.setTransactionSuccessful();
            } finally { db.endTransaction(); }
            return true;
        } catch (JSONException | RuntimeException error) { return false; }
    }
}
