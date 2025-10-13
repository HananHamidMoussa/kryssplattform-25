// metro.config.js
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);
// Add support for .cjs files
config.resolver.sourceExts.push("cjs");

// Wrap config with nativewind
module.exports = withNativeWind(config, { input: "./global.css" });