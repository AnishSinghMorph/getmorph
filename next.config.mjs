export default {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  trailingSlash: true,
  devIndicators: false,
  webpack(config, { webpack, dev, isServer }) {
    config.resolve.alias["react-native$"] = "react-native-web";
    config.resolve.extensions = [".web.js", ...config.resolve.extensions];
    config.plugins.push(
      new webpack.DefinePlugin({ __DEV__: JSON.stringify(dev), ...(!isServer && {global:"globalThis"}) }),
    );
    return config;
  },
};
