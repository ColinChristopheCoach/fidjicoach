// Correctifs appliqués après « npm install » aux modules qui ne suivent pas encore Capacitor 9 / Android Gradle 9.
const fs = require('fs');
const f = 'node_modules/@capacitor-community/background-geolocation/android/build.gradle';
if (fs.existsSync(f)) {
  const s = fs.readFileSync(f, 'utf8');
  const t = s.replace(/proguard-android\.txt/g, 'proguard-android-optimize.txt');
  if (t !== s) { fs.writeFileSync(f, t); console.log('Correctif appliqué : ' + f); }
}
