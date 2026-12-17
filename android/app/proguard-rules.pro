# Keep WebView JS interfaces intact if R8 is enabled
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
