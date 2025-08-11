import { InjectionKey, Ref } from 'vue'

export interface RadioGroupContext {
  value: Ref<string | undefined>
  setValue: (v: string) => void
  name: string
}

export const radioGroupKey: InjectionKey<RadioGroupContext> = Symbol('radio-group')
