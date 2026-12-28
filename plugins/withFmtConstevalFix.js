const { withDangerousMod } = require("@expo/config-plugins");
const fs = require("fs");
const path = require("path");

/**
 * fmt (pulled in by RCT-Folly, a React Native dependency) fails to compile
 * under Apple clang 21 (Xcode 26+), which enforces `consteval` strictly and
 * rejects fmt's FMT_STRING format-string checks:
 *
 *   error: call to consteval function ... is not a constant expression
 *
 * The fix is to force `FMT_USE_CONSTEVAL 0` so fmt validates format strings at
 * runtime instead. A preprocessor `-D` define does NOT work because fmt's
 * base.h unconditionally re-#defines the macro; we must patch the header after
 * the pod is downloaded. This plugin injects a post_install hook into the
 * Podfile that does exactly that — so the fix survives `prebuild --clean` and
 * applies on EAS Build too. See facebook/react-native#55601, fmtlib/fmt#4740.
 *
 * Remove this once React Native / fmt ship an Xcode 26-compatible version.
 */

const PATCH = [
  "    # --- FMT_CONSTEVAL_FIX: fmt fails under Apple clang 21 (Xcode 26); force runtime validation ---",
  "    fmt_base = File.join(installer.sandbox.root, 'fmt', 'include', 'fmt', 'base.h')",
  "    if File.exist?(fmt_base)",
  "      text = File.read(fmt_base)",
  "      unless text.include?('FMT_CONSTEVAL_FIX_APPLIED')",
  '        text.sub!("#if FMT_USE_CONSTEVAL", "#undef FMT_USE_CONSTEVAL\\n#define FMT_USE_CONSTEVAL 0 /* FMT_CONSTEVAL_FIX_APPLIED */\\n#if FMT_USE_CONSTEVAL")',
  "        File.write(fmt_base, text)",
  "      end",
  "    end",
].join("\n");

module.exports = function withFmtConstevalFix(config) {
  return withDangerousMod(config, [
    "ios",
    (config) => {
      const podfile = path.join(config.modRequest.platformProjectRoot, "Podfile");
      let contents = fs.readFileSync(podfile, "utf8");
      if (!contents.includes("FMT_CONSTEVAL_FIX")) {
        contents = contents.replace(
          /post_install do \|installer\|\n/,
          `post_install do |installer|\n${PATCH}\n`
        );
        fs.writeFileSync(podfile, contents);
      }
      return config;
    },
  ]);
};
