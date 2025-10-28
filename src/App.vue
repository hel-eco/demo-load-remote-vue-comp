<template>
  <div>
    <HelloWorld msg="Hello hel-micro!" />
  </div>
</template>

<script>
import HelloWorldVue from "./components/HelloWorld.vue";

export default {
  name: "App",
  components: {
    HelloWorld: HelloWorldVue,
  },
};
</script>
