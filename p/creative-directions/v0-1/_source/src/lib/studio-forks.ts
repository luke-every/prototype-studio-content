// Written by the studio from .studio/forks.json: the copies of components this project has made, and the props each starts with.
import type { ComponentType } from "react";


import { Frame1 as F_frame1 } from "@/components/forks/Frame1/Frame1";
import { Frame12 as F_frame1_2 } from "@/components/forks/Frame1-2/Frame12";
import { ButtonComp as F_button_comp } from "@/components/forks/ButtonComp/ButtonComp";
import { ButtonComp2 as F_button_comp_2 } from "@/components/forks/ButtonComp-2/ButtonComp2";
import { NewButton as F_new_button } from "@/components/forks/NewButton/NewButton";
import { ButtonComp3 as F_button_comp_3 } from "@/components/forks/ButtonComp-3/ButtonComp3";
import { AutoLayout as F_auto_layout } from "@/components/forks/AutoLayout/AutoLayout";

export const elementTypes: Record<string, ComponentType<Record<string, unknown>>> = {
};

export const forks: Record<string, { component: ComponentType<Record<string, unknown>>; props: Record<string, unknown> }> = {
  "frame1": { component: F_frame1 as unknown as ComponentType<Record<string, unknown>>, props: {} },
  "frame1-2": { component: F_frame1_2 as unknown as ComponentType<Record<string, unknown>>, props: {} },
  "button-comp": { component: F_button_comp as unknown as ComponentType<Record<string, unknown>>, props: {} },
  "button-comp-2": { component: F_button_comp_2 as unknown as ComponentType<Record<string, unknown>>, props: {} },
  "new-button": { component: F_new_button as unknown as ComponentType<Record<string, unknown>>, props: {} },
  "button-comp-3": { component: F_button_comp_3 as unknown as ComponentType<Record<string, unknown>>, props: {} },
  "auto-layout": { component: F_auto_layout as unknown as ComponentType<Record<string, unknown>>, props: {} },
};
