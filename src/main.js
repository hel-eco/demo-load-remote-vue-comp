import Vue from "vue";
import { preFetchLib, bindVueRuntime } from "hel-micro";

bindVueRuntime({ Vue });

async function main() {
  // from unpkg by default

  // from user custom deploy location
  await preFetchLib("hel-tpl-remote-vue-comps", {
    custom: {
      host: 'http://localhost:7001',
      enable: true,
    },
  });

  await import("./loadApp");
}

main().catch(console.error);
