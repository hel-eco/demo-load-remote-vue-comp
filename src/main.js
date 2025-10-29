import Vue from "vue";
import { preFetchLib, bindVueRuntime } from "hel-micro";

bindVueRuntime({ Vue });

async function main() {

  // from user custom deploy location
  await preFetchLib("hel-tpl-remote-vue2-rsbuild-comp", {
    custom: {
      host: 'http://localhost:7001', // 微模块开发环境联调
      // host: 'http://localhost:9001', // 微模块打包后联调
      enable: true,
    },
  });

  await import("./loadApp");
}

main().catch(console.error);
