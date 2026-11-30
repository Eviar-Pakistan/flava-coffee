import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  customerList,
  desktopInventory,
  desktopInvoices,
  desktopOrders,
  dispatches,
  inventoryItems,
  mobileOrders,
  paymentList,
  receiptList,
  teamUsers,
  warehouseList,
  warehouses,
  type EntityStatus,
  type InvoiceStatus,
  type OrderStatus,
  type StockStatus,
  type WarehouseOpsStatus,
} from '../data/mockData'

const STORAGE_KEY = 'flava-coffee-ops'
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function currentDate() {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

function shiftBookDate(value: string) {
  const match = value.match(/^(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4})$/)
  if (!match) return value.includes('2025') ? value.replaceAll('2025', '2026') : value
  const today = currentDate()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)
  let day = Number(match[1])
  let month = MONTHS.indexOf(match[2])
  let year = Number(match[3])
  if (year < today.getFullYear()) {
    year = today.getFullYear()
    month = today.getMonth()
  }
  const lastDay = new Date(year, month + 1, 0).getDate()
  let next = new Date(year, month, Math.min(day, lastDay))
  if (next > yesterday) {
    const pastDay = Math.min(day, yesterday.getDate())
    next = new Date(yesterday.getFullYear(), yesterday.getMonth(), pastDay)
    if (next > yesterday) next = yesterday
  }
  return `${next.getDate()} ${MONTHS[next.getMonth()]} ${next.getFullYear()}`
}

function migrateDates<T>(value: T): T {
  if (typeof value === 'string') return shiftBookDate(value) as T
  if (Array.isArray(value)) return value.map((item) => migrateDates(item)) as T
  if (value && typeof value === 'object') {
    const next: Record<string, unknown> = {}
    for (const [key, child] of Object.entries(value)) next[key] = migrateDates(child)
    return next as T
  }
  return value
}

export type OrderLine = {
  product: string
  bags: number
}

export type OrderRecord = {
  id: string
  customer: string
  city: string
  amount: string
  date: string
  status: OrderStatus
  warehouse?: string
  note?: string
  requiredBy?: string
  lines?: OrderLine[]
}

export type CustomerRecord = (typeof customerList)[number]
export type WarehouseRecord = (typeof warehouseList)[number]
export type HubRecord = (typeof warehouses)[number]
export type DesktopStockRecord = (typeof desktopInventory)[number]
export type MobileStockRecord = (typeof inventoryItems)[number]
export type InvoiceRecord = (typeof desktopInvoices)[number]
export type ReceiptRecord = (typeof receiptList)[number]
export type PaymentRecord = (typeof paymentList)[number]
export type UserRecord = (typeof teamUsers)[number]
export type DispatchRecord = (typeof dispatches)[number]

export type StockLog = {
  logId: string
  product: string
  qty: number
  location: string
  party: string
  direction: 'Inbound' | 'Outbound'
  date: string
}

export type Settings = {
  orgName: string
  currency: string
  tax: string
  defaultWarehouse: string
  notifyOrders: boolean
  notifyLowStock: boolean
  notifyOverdue: boolean
}

export type Notice = {
  id: string
  title: string
  detail: string
  time: string
  read: boolean
}

export type OpsData = {
  orders: OrderRecord[]
  customers: CustomerRecord[]
  warehouses: WarehouseRecord[]
  hubs: HubRecord[]
  desktopInventory: DesktopStockRecord[]
  mobileInventory: MobileStockRecord[]
  invoices: InvoiceRecord[]
  receipts: ReceiptRecord[]
  payments: PaymentRecord[]
  users: UserRecord[]
  dispatches: DispatchRecord[]
  stockLogs: StockLog[]
  settings: Settings
  notifications: Notice[]
}

const defaultSettings = (): Settings => ({
  orgName: 'Flava Coffee Operations',
  currency: 'PKR',
  tax: '8',
  defaultWarehouse: 'Karachi (KHI)',
  notifyOrders: true,
  notifyLowStock: true,
  notifyOverdue: true,
})

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function seedOrders(): OrderRecord[] {
  const desktop = clone(desktopOrders) as OrderRecord[]
  const ids = new Set(desktop.map((order) => order.id))
  const extra = (clone(mobileOrders) as OrderRecord[]).filter((order) => !ids.has(order.id))
  return [...desktop, ...extra]
}

function seedLogs(): StockLog[] {
  const inboundDates = ['28 Nov 2026', '16 Nov 2026', '20 Oct 2026', '6 Oct 2026']
  const outboundDates = ['27 Nov 2026', '12 Nov 2026', '24 Oct 2026', '4 Oct 2026']
  const inbound = desktopInventory.slice(0, 4).map((item, index) => ({
    logId: `IN-${880 + index}`,
    product: item.product,
    qty: 40 + index * 5,
    location: item.location,
    party: 'Import — Karachi Port',
    direction: 'Inbound' as const,
    date: inboundDates[index],
  }))
  const outbound = desktopInventory.slice(0, 4).map((item, index) => ({
    logId: `OUT-${880 + index}`,
    product: item.product,
    qty: 15 + index * 3,
    location: item.location,
    party: 'Transfer / Dispatch',
    direction: 'Outbound' as const,
    date: outboundDates[index],
  }))
  return [...inbound, ...outbound]
}

function defaultData(): OpsData {
  return {
    orders: seedOrders(),
    customers: clone(customerList),
    warehouses: clone(warehouseList),
    hubs: clone(warehouses),
    desktopInventory: clone(desktopInventory),
    mobileInventory: clone(inventoryItems),
    invoices: clone(desktopInvoices),
    receipts: clone(receiptList),
    payments: clone(paymentList),
    users: clone(teamUsers),
    dispatches: clone(dispatches),
    stockLogs: seedLogs(),
    settings: defaultSettings(),
    notifications: [
      {
        id: 'n1',
        title: 'New order ORD-2841',
        detail: 'Café Aroma submitted an order for Karachi.',
        time: '15 min ago',
        read: false,
      },
      {
        id: 'n2',
        title: 'Low stock',
        detail: 'Kenya AA is below the Lahore threshold.',
        time: '1 hr ago',
        read: false,
      },
      {
        id: 'n3',
        title: 'Invoice overdue',
        detail: 'INV-1089 for Roast House PK is overdue.',
        time: '2 days ago',
        read: true,
      },
    ],
  }
}

function isOpsData(value: unknown): value is OpsData {
  if (!value || typeof value !== 'object') return false
  const data = value as OpsData
  return (
    Array.isArray(data.orders) &&
    Array.isArray(data.customers) &&
    Array.isArray(data.warehouses) &&
    Array.isArray(data.invoices) &&
    Array.isArray(data.users) &&
    !!data.settings &&
    typeof data.settings.orgName === 'string'
  )
}

const DEFAULT_CAPACITY_BAGS: Record<string, number> = {
  'KHI-01': 1000,
  'LHE-01': 600,
  'ISB-01': 900,
  'KHI-02': 400,
}

function normalizeWarehouse(warehouse: WarehouseRecord): WarehouseRecord {
  const stored = Number(warehouse.capacityBags)
  return {
    ...warehouse,
    capacityBags:
      Number.isFinite(stored) && stored > 0
        ? stored
        : (DEFAULT_CAPACITY_BAGS[warehouse.code] ?? 0),
  }
}

export function stockWarehouseCode(
  item: { location: string; warehouseCode?: string },
  warehouses: { code: string; city: string }[],
) {
  if (item.warehouseCode && warehouses.some((warehouse) => warehouse.code === item.warehouseCode)) {
    return item.warehouseCode
  }
  const code = item.location.match(/\(([^)]+)\)/)?.[1]
  if (code) {
    return (
      warehouses.find((warehouse) => warehouse.code === code)?.code ??
      warehouses.find((warehouse) => warehouse.code === `${code}-01`)?.code ??
      warehouses.find((warehouse) => warehouse.code.startsWith(`${code}-`))?.code
    )
  }
  return warehouses.find((warehouse) =>
    item.location.toLowerCase().includes(warehouse.city.toLowerCase()),
  )?.code
}

function hydrateOrders(orders: OrderRecord[]) {
  const seeded = new Map(
    [...desktopOrders, ...mobileOrders].map((order) => [order.id, order as OrderRecord]),
  )
  return orders.map((order) => {
    const seed = seeded.get(order.id)
    if (!seed) return order
    return {
      ...order,
      date: seed.date,
      requiredBy: seed.requiredBy,
      status: seed.status,
    }
  })
}

function hydrateLogs(logs: StockLog[]) {
  const seeded = new Map(seedLogs().map((log) => [log.logId, log]))
  return logs.map((log) => {
    const seed = seeded.get(log.logId)
    if (seed) return { ...log, date: seed.date }
    return { ...log, date: log.date || displayDate() }
  })
}

function loadData(): OpsData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultData()
    const parsed = JSON.parse(raw) as unknown
    if (!isOpsData(parsed)) return defaultData()
    const loaded = migrateDates({
      ...defaultData(),
      ...parsed,
      settings: { ...defaultSettings(), ...parsed.settings },
    })
    return {
      ...loaded,
      warehouses: loaded.warehouses.map(normalizeWarehouse),
      orders: hydrateOrders(loaded.orders),
      stockLogs: hydrateLogs(loaded.stockLogs),
    }
  } catch {
    return defaultData()
  }
}

function nextId(ids: string[], prefix: string) {
  const numbers = ids.map((id) => {
    const match = id.match(/(\d+)$/)
    return match ? Number(match[1]) : 0
  })
  const next = Math.max(0, ...numbers) + 1
  const sample = ids.find((id) => id.startsWith(prefix)) ?? ids[0] ?? ''
  const width = sample.match(/(\d+)$/)?.[1].length ?? 4
  return `${prefix}${String(next).padStart(width, '0')}`
}

export function money(amount: number) {
  return `PKR ${Math.round(amount).toLocaleString('en-PK')}`
}

export function displayDate(date = currentDate()) {
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`
}

export function matchesDateRange(date: string, range: string) {
  if (range.startsWith('All')) return true
  const [day, monthName, year] = date.split(' ')
  const month = MONTHS.indexOf(monthName ?? '')
  if (!day || month < 0 || !year) return true
  const parsed = new Date(Number(year), month, Number(day))
  const current = currentDate()
  if (range === 'This quarter') {
    const startMonth = Math.floor(current.getMonth() / 3) * 3
    const start = new Date(current.getFullYear(), startMonth, 1)
    const end = new Date(current.getFullYear(), startMonth + 3, 0)
    return parsed >= start && parsed <= end
  }
  if (range === 'YTD') return parsed.getFullYear() === current.getFullYear() && parsed <= current
  const start = new Date(current)
  if (range === 'Last 7 days') start.setDate(start.getDate() - 7)
  else if (range === 'Last 30 days') start.setDate(start.getDate() - 30)
  else return true
  return parsed >= start && parsed <= current
}

const CITY_CODE: Record<string, string> = {
  Karachi: 'KHI',
  Lahore: 'LHE',
  Islamabad: 'ISB',
}

const HUB_ID: Record<string, string> = {
  'Karachi (KHI)': 'karachi',
  'Lahore (LHE)': 'lahore',
  'Islamabad (ISB)': 'islamabad',
}

function stockStatus(available: number): StockStatus {
  if (available <= 0) return 'Out of Stock'
  if (available < 80) return 'Low Stock'
  return 'In Stock'
}

function warehouseCode(city: string, existing: string[]) {
  const abbr = CITY_CODE[city] ?? city.slice(0, 3).toUpperCase()
  const numbers = existing
    .filter((code) => code.startsWith(`${abbr}-`))
    .map((code) => Number(code.split('-')[1]) || 0)
  const next = Math.max(0, ...numbers) + 1
  return `${abbr}-${String(next).padStart(2, '0')}`
}

type OrderInput = {
  customer: string
  city: string
  amount: string
  note?: string
  status?: OrderStatus
  requiredBy?: string
  lines?: OrderLine[]
}

export function parseDisplayDate(value: string) {
  const [day, monthName, year] = value.split(' ')
  const month = MONTHS.indexOf(monthName ?? '')
  if (!day || month < 0 || !year) return null
  return new Date(Number(year), month, Number(day))
}

export function orderDue(order: { date: string; requiredBy?: string }) {
  if (order.requiredBy) return parseDisplayDate(order.requiredBy)
  const ordered = parseDisplayDate(order.date)
  if (!ordered) return null
  const due = new Date(ordered)
  due.setDate(due.getDate() + 7)
  return due
}

export function orderTiming(
  order: { date: string; requiredBy?: string; status: string },
  asOf = currentDate(),
): 'on-time' | 'late' | 'open' {
  const due = orderDue(order)
  if (!due) return 'open'
  const fulfilled = order.status === 'Delivered' || order.status === 'Invoiced'
  const ordered = parseDisplayDate(order.date)
  if (fulfilled) {
    if (ordered && ordered.getTime() <= due.getTime()) return 'on-time'
    return 'late'
  }
  const endToday = new Date(asOf.getFullYear(), asOf.getMonth(), asOf.getDate())
  if (endToday.getTime() > due.getTime()) return 'late'
  return 'open'
}

type OpsContextValue = {
  data: OpsData
  toast: string | null
  salesQuery: string
  setSalesQuery: (value: string) => void
  addOrder: (input: OrderInput) => void
  updateOrder: (id: string, patch: Partial<OrderRecord>) => void
  deleteOrder: (id: string) => void
  decideOrder: (id: string, decision: 'Approved' | 'Rejected', warehouse: string, note: string) => void
  addCustomer: (input: {
    name: string
    city: string
    segment: string
    contact: string
    phone: string
  }) => void
  updateCustomer: (id: string, patch: Partial<CustomerRecord>) => void
  deleteCustomer: (id: string) => void
  addWarehouse: (input: {
    name: string
    city: string
    operator: string
    manager: string
    capacityBags: number
  }) => string
  updateWarehouse: (code: string, patch: Partial<WarehouseRecord>) => void
  deleteWarehouse: (code: string) => void
  addWarehouseStock: (input: {
    warehouseCode: string
    product: string
    bags: number
    capacityBags?: number
  }) => string | null
  transferStock: (input: {
    from: string
    to: string
    product: string
    bags: number
  }) => string | null
  addInvoice: (input: {
    customer: string
    city: string
    amount: string
    orderId: string
    status: InvoiceStatus
  }) => void
  updateInvoice: (id: string, patch: Partial<InvoiceRecord>) => void
  deleteInvoice: (id: string) => void
  inviteUser: (input: {
    name: string
    email: string
    role: string
    team: string
    city: string
  }) => void
  updateUser: (id: string, patch: Partial<UserRecord>) => void
  deleteUser: (id: string) => void
  saveSettings: (patch: Partial<Settings>) => void
  markNotificationRead: (id: string) => void
  markAllNotificationsRead: () => void
}

const OpsContext = createContext<OpsContextValue | null>(null)

export function OpsProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<OpsData>(loadData)
  const [toast, setToast] = useState<string | null>(null)
  const [salesQuery, setSalesQuery] = useState('')
  const toastTimer = useRef<number | null>(null)

  useEffect(() => {
    setData((current) => {
      const migrated = migrateDates(current)
      const next = {
        ...migrated,
        orders: hydrateOrders(migrated.orders),
        stockLogs: hydrateLogs(migrated.stockLogs),
      }
      return JSON.stringify(next) === JSON.stringify(current) ? current : next
    })
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      // Private mode or a full quota leaves the in-memory copy in place.
    }
  }, [data])

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    }
  }, [])

  const flash = (message: string) => {
    setToast(message)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2400)
  }

  const value = useMemo<OpsContextValue>(() => {
    const pushNotice = (current: OpsData, title: string, detail: string): Notice[] => [
      {
        id: `n-${Date.now()}`,
        title,
        detail,
        time: 'Just now',
        read: false,
      },
      ...current.notifications,
    ]

    return {
      data,
      toast,
      salesQuery,
      setSalesQuery,
      addOrder: (input) => {
        const id = nextId(data.orders.map((order) => order.id), 'ORD-')
        const order: OrderRecord = {
          id,
          customer: input.customer.trim(),
          city: input.city,
          amount: input.amount,
          date: displayDate(),
          status: input.status ?? 'Pending',
          note: input.note?.trim() || undefined,
          requiredBy: input.requiredBy,
          lines: input.lines,
        }
        setData((current) => ({
          ...current,
          orders: [order, ...current.orders],
          notifications: current.settings.notifyOrders
            ? pushNotice(current, `New order ${id}`, `${order.customer} · ${order.city} · ${order.amount}`)
            : current.notifications,
        }))
        flash(`${id} saved`)
      },
      updateOrder: (id, patch) => {
        setData((current) => ({
          ...current,
          orders: current.orders.map((order) => (order.id === id ? { ...order, ...patch } : order)),
        }))
        flash(`${id} updated`)
      },
      deleteOrder: (id) => {
        setData((current) => ({
          ...current,
          orders: current.orders.filter((order) => order.id !== id),
        }))
        flash(`${id} removed`)
      },
      decideOrder: (id, decision, warehouse, note) => {
        setData((current) => {
          const order = current.orders.find((item) => item.id === id)
          const orders = current.orders.map((item) =>
            item.id === id ? { ...item, status: decision, warehouse, note } : item,
          )
          let nextDispatches = current.dispatches
          if (decision === 'Approved' && order && !current.dispatches.some((item) => item.orderId === id)) {
            nextDispatches = [
              {
                id: nextId(current.dispatches.map((item) => item.id), 'DSP-'),
                orderId: id,
                customer: order.customer,
                city: order.city,
                status: 'Preparing',
                step: 0,
              },
              ...current.dispatches,
            ]
          }
          if (decision === 'Rejected') {
            nextDispatches = current.dispatches.filter((item) => item.orderId !== id)
          }
          return { ...current, orders, dispatches: nextDispatches }
        })
        flash(decision === 'Approved' ? `${id} approved` : `${id} rejected`)
      },
      addCustomer: (input) => {
        const id = nextId(data.customers.map((customer) => customer.id), 'CUS-')
        const customer: CustomerRecord = {
          id,
          name: input.name.trim(),
          city: input.city,
          segment: input.segment.trim() || 'Café Chain',
          contact: input.contact.trim(),
          phone: input.phone.trim(),
          creditLimit: 'PKR 1.0M',
          outstanding: 'PKR 0',
          ordersYtd: 0,
          status: 'Active',
        }
        setData((current) => ({ ...current, customers: [customer, ...current.customers] }))
        flash(`${customer.name} added`)
      },
      updateCustomer: (id, patch) => {
        setData((current) => ({
          ...current,
          customers: current.customers.map((customer) =>
            customer.id === id ? { ...customer, ...patch } : customer,
          ),
        }))
        flash('Customer updated')
      },
      deleteCustomer: (id) => {
        setData((current) => ({
          ...current,
          customers: current.customers.filter((customer) => customer.id !== id),
        }))
        flash('Customer removed')
      },
      addWarehouse: (input) => {
        const code = warehouseCode(
          input.city,
          data.warehouses.map((warehouse) => warehouse.code),
        )
        const warehouse: WarehouseRecord = {
          code,
          name: input.name.trim(),
          city: input.city,
          operator: input.operator.trim() || 'Flava In-House',
          capacityMt: 0,
          usedMt: 0,
          capacityBags: input.capacityBags,
          skus: 0,
          value: 'PKR 0',
          manager: input.manager.trim(),
          status: 'Operational' as WarehouseOpsStatus,
        }
        setData((current) => {
          const hubId = input.city.toLowerCase()
          const hubs = current.hubs.some((hub) => hub.id === hubId)
            ? current.hubs
            : [
                ...current.hubs,
                {
                  id: hubId,
                  name: input.city,
                  operator: warehouse.operator,
                  totalStock: '0 MT',
                  skus: 0,
                  value: 'PKR 0',
                },
              ]
          return { ...current, warehouses: [warehouse, ...current.warehouses], hubs }
        })
        flash(`${code} added`)
        return code
      },
      updateWarehouse: (code, patch) => {
        setData((current) => ({
          ...current,
          warehouses: current.warehouses.map((warehouse) =>
            warehouse.code === code ? { ...warehouse, ...patch } : warehouse,
          ),
        }))
        flash(`${code} updated`)
      },
      deleteWarehouse: (code) => {
        setData((current) => ({
          ...current,
          warehouses: current.warehouses.filter((warehouse) => warehouse.code !== code),
        }))
        flash(`${code} removed`)
      },
      addWarehouseStock: ({ warehouseCode: code, product, bags, capacityBags }) => {
        if (!product.trim()) return 'Choose a product.'
        if (!Number.isFinite(bags) || bags <= 0) return 'Enter a bag quantity greater than zero.'
        const warehouse = data.warehouses.find((item) => item.code === code)
        if (!warehouse) return 'Choose a warehouse.'
        const template = data.desktopInventory.find((item) => item.product === product)
        if (!template) return `${product} is not in the catalog.`
        const nextCapacity =
          capacityBags !== undefined && Number.isFinite(capacityBags) && capacityBags > 0
            ? capacityBags
            : undefined
        setData((current) => {
          const site = current.warehouses.find((item) => item.code === code) ?? warehouse
          const items = current.desktopInventory.map((item) => ({ ...item }))
          const index = items.findIndex(
            (item) => item.product === product && stockWarehouseCode(item, current.warehouses) === code,
          )
          let nextItems: DesktopStockRecord[]
          if (index >= 0) {
            const item = items[index]
            const available = item.available + bags
            const updated: DesktopStockRecord = {
              ...item,
              bags: item.bags + bags,
              available,
              status: stockStatus(available),
              warehouseCode: code,
            }
            nextItems = [updated, ...items.filter((_, itemIndex) => itemIndex !== index)]
          } else {
            nextItems = [
              {
                product: template.product,
                sku: template.sku,
                category: template.category,
                bags,
                reserved: 0,
                available: bags,
                status: stockStatus(bags),
                location: `${site.city} (${site.code})`,
                warehouseCode: code,
              },
              ...items,
            ]
          }
          const skuCount = new Set(
            nextItems
              .filter((item) => stockWarehouseCode(item, current.warehouses) === code)
              .map((item) => item.sku),
          ).size
          const logId = nextId(
            current.stockLogs.filter((log) => log.direction === 'Inbound').map((log) => log.logId),
            'IN-',
          )
          return {
            ...current,
            desktopInventory: nextItems,
            warehouses: current.warehouses.map((item) =>
              item.code === code
                ? { ...item, skus: skuCount, capacityBags: nextCapacity ?? item.capacityBags }
                : item,
            ),
            stockLogs: [
              {
                logId,
                product,
                qty: bags,
                location: `${site.city} (${site.code})`,
                party: `Stock added at ${site.name}`,
                direction: 'Inbound' as const,
                date: displayDate(),
              },
              ...current.stockLogs,
            ],
          }
        })
        flash(`Added ${bags} bags of ${product} to ${warehouse.name}`)
        return null
      },
      transferStock: ({ from, to, product, bags }) => {
        if (from === to) return 'Choose two different warehouses.'
        if (!Number.isFinite(bags) || bags <= 0) return 'Enter a bag quantity greater than zero.'
        const source = data.desktopInventory.find(
          (item) => item.product === product && item.location === from,
        )
        if (!source) return `${product} is not stocked at ${from}.`
        if (source.available < bags) return `Only ${source.available} bags are available at ${from}.`
        setData((current) => {
          const items = current.desktopInventory.map((item) => ({ ...item }))
          const sourceIndex = items.findIndex(
            (item) => item.product === product && item.location === from,
          )
          if (sourceIndex < 0) return current
          const source = items[sourceIndex]
          const sourceNext = {
            ...source,
            bags: source.bags - bags,
            available: source.available - bags,
            status: stockStatus(source.available - bags),
          }
          const destIndex = items.findIndex(
            (item) => item.product === product && item.location === to,
          )
          const destCode = stockWarehouseCode({ location: to }, current.warehouses)
          const destNext =
            destIndex >= 0
              ? {
                  ...items[destIndex],
                  bags: items[destIndex].bags + bags,
                  available: items[destIndex].available + bags,
                  status: stockStatus(items[destIndex].available + bags),
                  warehouseCode: destCode ?? items[destIndex].warehouseCode,
                }
              : {
                  ...source,
                  bags,
                  reserved: 0,
                  available: bags,
                  location: to,
                  status: stockStatus(bags),
                  warehouseCode: destCode ?? source.warehouseCode,
                }
          const rest = items.filter((_, index) => index !== sourceIndex && index !== destIndex)
          const desktopInventoryNext = [destNext, sourceNext, ...rest]
          const fromHub = HUB_ID[from]
          const toHub = HUB_ID[to]
          const mobileInventory = current.mobileInventory.map((item) => ({ ...item }))
          if (fromHub) {
            const mobileSource = mobileInventory.find(
              (item) => item.name === product && item.warehouse === fromHub,
            )
            if (mobileSource) {
              mobileSource.bags = Math.max(0, mobileSource.bags - bags)
              mobileSource.status = stockStatus(mobileSource.bags)
            }
          }
          if (toHub) {
            const mobileDest = mobileInventory.find(
              (item) => item.name === product && item.warehouse === toHub,
            )
            const template = current.mobileInventory.find((item) => item.name === product)
            if (mobileDest) {
              mobileDest.bags += bags
              mobileDest.status = stockStatus(mobileDest.bags)
            } else if (template) {
              mobileInventory.push({
                ...template,
                bags,
                warehouse: toHub,
                status: stockStatus(bags),
              })
            }
          }
          const outId = nextId(
            current.stockLogs.filter((log) => log.direction === 'Outbound').map((log) => log.logId),
            'OUT-',
          )
          const inId = nextId(
            current.stockLogs.filter((log) => log.direction === 'Inbound').map((log) => log.logId),
            'IN-',
          )
          const logs: StockLog[] = [
            {
              logId: outId,
              product,
              qty: bags,
              location: from,
              party: `Transfer to ${to}`,
              direction: 'Outbound',
              date: displayDate(),
            },
            {
              logId: inId,
              product,
              qty: bags,
              location: to,
              party: `Transfer from ${from}`,
              direction: 'Inbound',
              date: displayDate(),
            },
            ...current.stockLogs,
          ]
          const low = sourceNext.available < 80
          return {
            ...current,
            desktopInventory: desktopInventoryNext,
            mobileInventory,
            stockLogs: logs,
            notifications:
              low && current.settings.notifyLowStock
                ? pushNotice(
                    current,
                    'Low stock',
                    `${product} has ${sourceNext.available} bags left at ${from}.`,
                  )
                : current.notifications,
          }
        })
        flash(`Moved ${bags} bags of ${product}`)
        return null
      },
      addInvoice: (input) => {
        const id = nextId(data.invoices.map((invoice) => invoice.id), 'INV-')
        const invoice: InvoiceRecord = {
          id,
          orderId: input.orderId.trim() || '—',
          customer: input.customer,
          city: input.city,
          date: displayDate(),
          amount: input.amount,
          status: input.status,
        }
        setData((current) => ({
          ...current,
          invoices: [invoice, ...current.invoices],
          notifications:
            input.status === 'Overdue' && current.settings.notifyOverdue
              ? pushNotice(current, 'Invoice overdue', `${id} for ${invoice.customer} is overdue.`)
              : current.notifications,
        }))
        flash(`${id} created`)
      },
      updateInvoice: (id, patch) => {
        setData((current) => ({
          ...current,
          invoices: current.invoices.map((invoice) =>
            invoice.id === id ? { ...invoice, ...patch } : invoice,
          ),
        }))
        flash(`${id} updated`)
      },
      deleteInvoice: (id) => {
        setData((current) => ({
          ...current,
          invoices: current.invoices.filter((invoice) => invoice.id !== id),
        }))
        flash(`${id} removed`)
      },
      inviteUser: (input) => {
        const id = nextId(data.users.map((user) => user.id), 'USR-')
        const user: UserRecord = {
          id,
          name: input.name.trim(),
          email: input.email.trim(),
          role: input.role,
          city: input.city,
          team: input.team,
          lastActive: 'Invited',
          status: 'Invited' as EntityStatus,
        }
        setData((current) => ({ ...current, users: [user, ...current.users] }))
        flash(`${user.name} created`)
      },
      updateUser: (id, patch) => {
        setData((current) => ({
          ...current,
          users: current.users.map((user) => (user.id === id ? { ...user, ...patch } : user)),
        }))
        flash('User updated')
      },
      deleteUser: (id) => {
        setData((current) => ({
          ...current,
          users: current.users.filter((user) => user.id !== id),
        }))
        flash('User removed')
      },
      saveSettings: (patch) => {
        setData((current) => ({ ...current, settings: { ...current.settings, ...patch } }))
        flash('Settings saved')
      },
      markNotificationRead: (id) => {
        setData((current) => ({
          ...current,
          notifications: current.notifications.map((item) =>
            item.id === id ? { ...item, read: true } : item,
          ),
        }))
      },
      markAllNotificationsRead: () => {
        setData((current) => ({
          ...current,
          notifications: current.notifications.map((item) => ({ ...item, read: true })),
        }))
      },
    }
  }, [data, salesQuery, toast])

  return (
    <OpsContext.Provider value={value}>
      {children}
      {toast ? (
        <div className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white shadow-lg">
          {toast}
        </div>
      ) : null}
    </OpsContext.Provider>
  )
}

export function useOps() {
  const context = useContext(OpsContext)
  if (!context) throw new Error('useOps must be used within OpsProvider')
  return context
}

export function paginate<T>(rows: T[], page: number, pageSize = 5) {
  const pages = Math.max(1, Math.ceil(rows.length / pageSize))
  const current = Math.min(Math.max(page, 1), pages)
  const start = (current - 1) * pageSize
  return {
    page: current,
    pages,
    slice: rows.slice(start, start + pageSize),
    from: rows.length === 0 ? 0 : start + 1,
    to: Math.min(start + pageSize, rows.length),
    total: rows.length,
  }
}
