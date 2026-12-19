import { createMemo, createSignal, For, onCleanup, Show, type Element } from "solid-js"
import { expect, userEvent, waitFor, within } from "storybook/test"
import type { Meta, StoryObj } from "storybook-solidjs-vite"
import { Alert } from "../alert/index.js"
import { Badge } from "../badge/index.js"
import { Button } from "../button/index.js"
import { Card } from "../card/index.js"
import { Dialog } from "../dialog/index.js"
import { Input } from "../input/index.js"
import { NumberInput } from "../number-input/index.js"
import { Pagination } from "../pagination/index.js"
import { Popover } from "../popover/index.js"
import { Progress } from "../progress/index.js"
import { RadioGroup } from "../radio-group/index.js"
import { Tabs } from "../tabs/index.js"
import { Toggle } from "../toggle/index.js"

const meta = {
  title: "Workflows/Farm",
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <main lang="fr" class="mx-auto grid max-w-xl gap-5 py-3">
        <Story />
      </main>
    ),
  ],
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

function Heading(props: { children: Element }) {
  return (
    <header>
      <p class="text-sm font-semibold tracking-body text-primary-text">Ferme du Moulin · 2026</p>
      <h1 class="text-3xl font-bold tracking-heading">{props.children}</h1>
    </header>
  )
}

const plots = [
  { name: "Les Grands Champs", crop: "Blé tendre", area: "12,4", irrigated: true, visits: 14 },
  { name: "La Combe", crop: "Colza", area: "8", irrigated: false, visits: 6 },
  { name: "Le Verger", crop: "Pommiers", area: "2,7", irrigated: true, visits: 9 },
  { name: "La Noue", crop: "Maïs", area: "5,2", irrigated: false, visits: 3 },
]

function Plots() {
  const [query, setQuery] = createSignal("")
  const [water, setWater] = createSignal(false)
  const [page, setPage] = createSignal(1)
  const results = createMemo(() =>
    plots.filter((p) => (!water() || p.irrigated) && p.name.toLowerCase().includes(query().trim().toLowerCase())),
  )
  const [selected, setSelected] = createSignal<(typeof plots)[number]>()
  return (
    <>
      <Heading>Mes parcelles</Heading>
      <div class="grid gap-2">
        <label class="font-semibold" for="search">
          Rechercher une parcelle
        </label>
        <Input
          type="search"
          id="search"
          placeholder="Nom de la parcelle"
          value={query()}
          onInput={(e) => {
            setQuery(e.currentTarget.value)
            setPage(1)
          }}
        />
        <div class="flex flex-wrap items-center justify-between gap-2">
          <Toggle.Root
            pressed={water()}
            onPressedChange={(v) => {
              setWater(v)
              setPage(1)
            }}
          >
            <Toggle.Indicator />
            Irriguées
          </Toggle.Root>
          <span class="text-sm text-muted tabular-nums" aria-live="polite">
            {results().length} résultat{results().length === 1 ? "" : "s"}
          </span>
        </div>
      </div>
      <div class="grid gap-3">
        <For
          each={results().slice((page() - 1) * 2, page() * 2)}
          fallback={<p>Aucune parcelle. Modifiez la recherche ou le filtre.</p>}
        >
          {(p) => (
            <Card.Root as="button" onClick={() => setSelected(p)}>
              <Card.Header>
                <Card.Title>{p.name}</Card.Title>
                <Card.Description>
                  {p.crop} · {p.area} ha
                </Card.Description>
                <Badge tone={p.irrigated ? "info" : "neutral"}>{p.irrigated ? "Irriguée" : "Non irriguée"}</Badge>
              </Card.Header>
            </Card.Root>
          )}
        </For>
      </div>
      <Show when={results().length > 2}>
        <Pagination.Root
          compact
          page={page()}
          count={results().length}
          pageSize={2}
          onPageChange={(d) => setPage(d.page)}
          translations={{ rootLabel: "Parcelles", itemLabel: ({ page }) => `Page ${page}` }}
        >
          <Pagination.Trigger.Prev as={Button} tone="neutral" variant="outline">
            Précédente
          </Pagination.Trigger.Prev>
          <Pagination.ProgressText>{(d) => `${d.page} / ${d.totalPages}`}</Pagination.ProgressText>
          <Pagination.Trigger.Next as={Button} tone="neutral" variant="outline">
            Suivante
          </Pagination.Trigger.Next>
        </Pagination.Root>
      </Show>
      <Dialog.Root
        open={!!selected()}
        onOpenChange={(d) => {
          if (!d.open) setSelected(undefined)
        }}
      >
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Title>{selected()?.name}</Dialog.Title>
            <Dialog.Description>
              {selected()?.crop} · {selected()?.area} ha · {selected()?.visits} interventions
            </Dialog.Description>
            <Dialog.Actions>
              <Dialog.Trigger.Close as={Button} variant="outline" tone="neutral">
                Fermer
              </Dialog.Trigger.Close>
            </Dialog.Actions>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>
    </>
  )
}

export const Parcels: Story = {
  render: () => <Plots />,
}

export const TestParcels: Story = {
  ...Parcels,
  name: "Test: Parcels",
  play: async ({ canvasElement }) => {
    const ui = within(canvasElement)
    await userEvent.click(ui.getByRole("button", { name: "Suivante" }))
    await ui.findByText("Le Verger")
    await userEvent.click(ui.getByRole("button", { name: "Irriguées" }))
    expect(ui.queryByText("La Noue")).toBeNull()
    await userEvent.type(ui.getByRole("searchbox"), "champs")
    await waitFor(() => expect(ui.getByText("1 résultat")).toBeVisible())
    await userEvent.click(ui.getByRole("button", { name: "Les Grands Champs" }))
    const dialog = await within(document.body).findByRole("dialog")
    expect(dialog).toHaveTextContent("14 interventions")
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(dialog).not.toBeInTheDocument())
  },
}

function Entry() {
  const [saved, setSaved] = createSignal("")
  const [invalid, setInvalid] = createSignal(false)
  return (
    <>
      <Heading>Nouvelle intervention</Heading>
      <p class="text-muted">Les Grands Champs · 12,4 ha</p>
      <form
        class="grid gap-5"
        onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          const bags = Number(data.get("sacs"))
          setInvalid(!(bags > 0))
          setSaved(bags > 0 ? `${data.get("travail")} · ${bags} sac${bags === 1 ? "" : "s"}` : "")
        }}
      >
        <RadioGroup.Root variant="compact" name="travail" defaultValue="Semis" onValueChange={() => setSaved("")}>
          <RadioGroup.Label>Type de travaux</RadioGroup.Label>
          <RadioGroup.Item value="Semis">
            <RadioGroup.Item.Text>Semis</RadioGroup.Item.Text>
            <RadioGroup.Item.Description>Implanter la culture</RadioGroup.Item.Description>
          </RadioGroup.Item>
          <RadioGroup.Item value="Ressemis">
            <RadioGroup.Item.Text>Ressemis</RadioGroup.Item.Text>
            <RadioGroup.Item.Description>Reprendre une zone mal levée</RadioGroup.Item.Description>
          </RadioGroup.Item>
        </RadioGroup.Root>
        <NumberInput.Root
          locale="fr-FR"
          name="sacs"
          min={0}
          defaultValue="0"
          invalid={invalid()}
          onValueChange={() => {
            setInvalid(false)
            setSaved("")
          }}
        >
          <NumberInput.Label>Sacs de semence</NumberInput.Label>
          <NumberInput.Control variant="stepper">
            <NumberInput.Trigger.Decrement>Un sac de moins</NumberInput.Trigger.Decrement>
            <NumberInput.Input aria-describedby="quantity-help" />
            <NumberInput.Trigger.Increment>Un sac de plus</NumberInput.Trigger.Increment>
          </NumberInput.Control>
          <p id="quantity-help" class={invalid() ? "text-danger-text" : "text-sm text-muted"} aria-live="polite">
            {invalid() ? "Indiquez au moins un sac." : "Nombre de sacs utilisés sur cette parcelle."}
          </p>
        </NumberInput.Root>
        <Button type="submit" block>
          Enregistrer
        </Button>
        <Show when={saved()}>
          <Alert.Root tone="success">
            <Alert.Indicator />
            <Alert.Title>Intervention enregistrée</Alert.Title>
            <Alert.Description>{saved()}</Alert.Description>
          </Alert.Root>
        </Show>
      </form>
    </>
  )
}
export const Intervention: Story = {
  render: () => <Entry />,
}

export const TestIntervention: Story = {
  ...Intervention,
  name: "Test: Intervention",
  play: async ({ canvasElement }) => {
    const ui = within(canvasElement)
    const submit = ui.getByRole("button", { name: "Enregistrer" })
    await userEvent.click(submit)
    await ui.findByText("Indiquez au moins un sac.")
    await userEvent.click(ui.getByText("Ressemis"))
    await userEvent.click(ui.getByRole("button", { name: "Un sac de plus" }))
    await userEvent.click(submit)
    await ui.findByText("Ressemis · 1 sac")
  },
}

export const Details: Story = {
  render: () => (
    <>
      <Heading>Les Grands Champs</Heading>
      <div class="flex flex-wrap items-center gap-3">
        <span class="tabular-nums">Blé tendre · 12,4 ha</span>
        <Badge tone="success" indicator="mark">
          Semé
        </Badge>
      </div>
      <Tabs.Root defaultValue="summary">
        <Tabs.List aria-label="Parcelle">
          <Tabs.Trigger value="summary">Résumé</Tabs.Trigger>
          <Tabs.Trigger value="work">Interventions</Tabs.Trigger>
          <Tabs.Trigger value="soil">Sol</Tabs.Trigger>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Content value="summary">
          <Card.Root>
            <Card.Header>
              <Card.Title as="h2">Campagne 2026</Card.Title>
              <Card.Description>3 visites sur 5 réalisées</Card.Description>
            </Card.Header>
            <Progress.Root value={60} translations={{ value: ({ percent }) => `${percent} %` }}>
              <Progress.Label>Visites de suivi</Progress.Label>
              <Progress.ValueText />
              <Progress.Track>
                <Progress.Range />
              </Progress.Track>
            </Progress.Root>
          </Card.Root>
          <Popover.Root>
            <Popover.Trigger as={Button} variant="ghost">
              Afficher le prochain passage
            </Popover.Trigger>
            <Popover.Positioner>
              <Popover.Content>
                <Popover.Title>Visite de suivi</Popover.Title>
                <Popover.Description>Le 23 mars, contrôler la levée près du fossé.</Popover.Description>
                <Popover.Actions>
                  <Popover.Trigger.Close as={Button} variant="outline">
                    Fermer
                  </Popover.Trigger.Close>
                </Popover.Actions>
              </Popover.Content>
            </Popover.Positioner>
          </Popover.Root>
        </Tabs.Content>
        <Tabs.Content value="work">
          <h2 class="text-lg font-bold">Dernières interventions</h2>
          <p>2 mars · Observation de la levée</p>
          <p>14 octobre · Semis</p>
        </Tabs.Content>
        <Tabs.Content value="soil">
          <p>Sol limoneux · pH 6,8</p>
        </Tabs.Content>
      </Tabs.Root>
    </>
  ),
}
export const TestDetails: Story = {
  ...Details,
  name: "Test: Details",
  play: async ({ canvasElement }) => {
    const ui = within(canvasElement)
    await userEvent.click(ui.getByText("Afficher le prochain passage"))
    await within(document.body).findByRole("dialog", { name: "Visite de suivi" })
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(within(document.body).queryByRole("dialog")).toBeNull())
    await userEvent.click(ui.getByRole("tab", { name: "Interventions" }))
    await ui.findByText("Dernières interventions")
  },
}

function Sync() {
  const [state, setState] = createSignal<"offline" | "sending" | "done">("offline")
  let timer: ReturnType<typeof setTimeout>
  onCleanup(() => clearTimeout(timer))
  return (
    <>
      <Heading>Synchronisation</Heading>
      <Alert.Root tone={state() === "done" ? "success" : "warning"}>
        <Alert.Indicator />
        <Alert.Title>
          {state() === "done" ? "Données à jour" : state() === "sending" ? "Envoi en cours…" : "Pas de réseau"}
        </Alert.Title>
        <Alert.Description>
          {state() === "done"
            ? "Les deux interventions ont été envoyées."
            : "Les deux interventions restent sur ce téléphone jusqu’à l’envoi."}
        </Alert.Description>
      </Alert.Root>
      <ul class="divide-y divide-border">
        {["Les Grands Champs", "La Combe"].map((name) => (
          <li class="flex flex-wrap items-center justify-between gap-2 py-3">
            <span>{name}</span>
            <Badge tone={state() === "done" ? "success" : "neutral"} indicator="mark">
              {state() === "done" ? "Envoyé" : "En attente"}
            </Badge>
          </li>
        ))}
      </ul>
      <Show when={state() !== "done"}>
        <Button
          loading={state() === "sending"}
          onClick={() => {
            setState("sending")
            timer = setTimeout(() => setState("done"), 800)
          }}
        >
          Réessayer
        </Button>
      </Show>
    </>
  )
}
export const Offline: Story = {
  render: () => <Sync />,
}

export const TestOffline: Story = {
  ...Offline,
  name: "Test: Offline",
  play: async ({ canvasElement }) => {
    const ui = within(canvasElement)
    await userEvent.click(ui.getByRole("button", { name: "Réessayer" }))
    await ui.findByText("Envoi en cours…")
    await ui.findByText("Données à jour", {}, { timeout: 3000 })
    expect(ui.getAllByText("Envoyé")).toHaveLength(2)
  },
}

function Removal() {
  const [deleted, setDeleted] = createSignal(false)
  return (
    <>
      <Heading>Gestion de la parcelle</Heading>
      <Show
        when={!deleted()}
        fallback={
          <Alert.Root tone="success">
            <Alert.Indicator />
            <Alert.Title>Parcelle supprimée</Alert.Title>
            <Alert.Description>Les Grands Champs et ses 14 interventions ont été supprimés.</Alert.Description>
          </Alert.Root>
        }
      >
        <Card.Root>
          <Card.Header>
            <Card.Title as="h2">Les Grands Champs</Card.Title>
            <Card.Description>Blé tendre · 12,4 ha · 14 interventions</Card.Description>
          </Card.Header>
          <Dialog.Root role="alertdialog">
            <Dialog.Trigger as={Button} variant="outline" tone="danger">
              Supprimer la parcelle
            </Dialog.Trigger>
            <Dialog.Backdrop />
            <Dialog.Positioner>
              <Dialog.Content>
                <Dialog.Title>Supprimer « Les Grands Champs » ?</Dialog.Title>
                <Dialog.Description>
                  Ses 14 interventions seront supprimées aussi. Cette action est définitive.
                </Dialog.Description>
                <Dialog.Actions>
                  <Dialog.Trigger.Close as={Button} tone="neutral" variant="outline">
                    Annuler
                  </Dialog.Trigger.Close>
                  <Dialog.Trigger.Close as={Button} tone="danger" onClick={() => setDeleted(true)}>
                    Supprimer
                  </Dialog.Trigger.Close>
                </Dialog.Actions>
              </Dialog.Content>
            </Dialog.Positioner>
          </Dialog.Root>
        </Card.Root>
      </Show>
    </>
  )
}
export const Delete: Story = {
  render: () => <Removal />,
}

export const TestDelete: Story = {
  ...Delete,
  name: "Test: Delete",
  play: async ({ canvasElement }) => {
    const ui = within(canvasElement),
      page = within(document.body)
    const trigger = ui.getByRole("button", { name: "Supprimer la parcelle" })
    await userEvent.click(trigger)
    await userEvent.click(await page.findByRole("button", { name: "Annuler" }))
    await waitFor(() => expect(trigger).toHaveFocus())
    await userEvent.click(trigger)
    await userEvent.click(await page.findByRole("button", { name: "Supprimer" }))
    await ui.findByText("Parcelle supprimée")
  },
}
