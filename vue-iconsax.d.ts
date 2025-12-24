declare module 'vue-iconsax' {
  import { DefineComponent } from 'vue';

  interface VsxIconProps {
    color: string;
    size: number | string;
    type: 'Linear' | 'Outline' | 'TwoTone' | 'Bulk' | 'Broken' | 'Bold';
    iconName: string;
  }

  const component: DefineComponent<VsxIconProps, {}, any>;
  export default component;
}