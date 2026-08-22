import { createContext, onCleanup, onMount, Show, useContext, type JSX, type ParentProps } from "solid-js"
import { createStore } from "solid-js/store"

type Registration = {
  id: symbol
  render: () => JSX.Element
}

type TitlebarRightSlot = {
  current: () => Registration | undefined
  register: (render: () => JSX.Element) => () => void
}

const TitlebarRightContext = createContext<TitlebarRightSlot>()

export function TitlebarRightProvider(props: ParentProps) {
  return (
    <TitlebarRightContext.Provider value={createTitlebarRightSlot()}>{props.children}</TitlebarRightContext.Provider>
  )
}

export function createTitlebarRightSlot(): TitlebarRightSlot {
  const [store, setStore] = createStore({ registrations: [] as Registration[] })
  return {
    current: () => store.registrations.at(-1),
    register(render) {
      const registration = { id: Symbol(), render }
      setStore("registrations", (items) => [...items, registration])
      return () => setStore("registrations", (items) => items.filter((item) => item.id !== registration.id))
    },
  }
}

export function TitlebarRightOutlet() {
  const slot = useTitlebarRightSlot()
  return (
    <Show when={slot.current()} keyed>
      {(registration) => registration.render()}
    </Show>
  )
}

export function useTitlebarRight(render: () => JSX.Element) {
  const slot = useTitlebarRightSlot()
  onMount(() => {
    const unregister = slot.register(render)
    onCleanup(unregister)
  })
}

function useTitlebarRightSlot() {
  const slot = useContext(TitlebarRightContext)
  if (!slot) throw new Error("useTitlebarRight must be used within TitlebarRightProvider")
  return slot
}
