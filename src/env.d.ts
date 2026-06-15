declare module "*.vue" {
    import type { DefineComponent } from "vue";
    const component: DefineComponent<{}, {}, any>;
    export default component;
  }

//该文件声明凡是一.vue结尾的文件，你都把它当成一个普通的Vue组件来看待，以防TS不认识vue文件.