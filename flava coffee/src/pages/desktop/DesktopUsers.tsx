import { Plus, UserRound } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Field, Modal, fieldClass } from '../../components/Modal'
import { RowMenu } from '../../components/RowMenu'
import { StatusBadge } from '../../components/desktop/StatusBadge'
import {
  DataTable,
  PageHeader,
  Panel,
  PrimaryButton,
  SearchInput,
  SelectField,
  StatCard,
  Tabs,
} from '../../components/desktop/ui'
import { useOps, type UserRecord } from '../../store/OpsProvider'

const tabs = ['Users', 'Teams', 'Roles']

const teams = [
  { name: 'Leadership', members: 1, focus: 'National oversight' },
  { name: 'Sales', members: 2, focus: 'City accounts & orders' },
  { name: 'Operations', members: 2, focus: 'Warehouse & stock' },
  { name: 'Logistics', members: 1, focus: 'Dispatch & tracking' },
  { name: 'Finance', members: 1, focus: 'Invoices & credit' },
]

const roles = [
  { role: 'National Manager', access: 'Full system', seats: 1 },
  { role: 'City Manager', access: 'City sales + reports', seats: 3 },
  { role: 'Warehouse Manager', access: 'Inventory + transfers', seats: 4 },
  { role: 'Dispatch Coordinator', access: 'Shipments only', seats: 3 },
  { role: 'Finance Analyst', access: 'Billing + ledger', seats: 2 },
]

const roleOptions = [
  'National Manager',
  'City Manager',
  'Warehouse Manager',
  'Dispatch Coordinator',
  'Finance Analyst',
  'Sales Lead',
]

export function DesktopUsers() {
  const { data, inviteUser, updateUser, deleteUser } = useOps()
  const teamUsers = data.users
  const [activeTab, setActiveTab] = useState('Users')
  const [team, setTeam] = useState('All Teams')
  const [query, setQuery] = useState('')
  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState<UserRecord | null>(null)
  const [formError, setFormError] = useState('')
  const [draft, setDraft] = useState({
    name: '',
    email: '',
    role: 'Sales Lead',
    team: 'Sales',
    city: 'Karachi',
  })

  const filtered = useMemo(() => {
    return teamUsers.filter((u) => {
      const matchTeam = team === 'All Teams' || u.team === team
      const q = query.toLowerCase()
      const matchQuery =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q)
      return matchTeam && matchQuery
    })
  }, [teamUsers, team, query])

  const teamCards = teams.map((item) => ({
    ...item,
    members: teamUsers.filter((user) => user.team === item.name).length,
  }))
  const roleRows = roles.map((item) => ({
    ...item,
    seats: teamUsers.filter((user) => user.role === item.role).length,
  }))

  const saveUser = () => {
    if (!draft.name.trim() || !draft.email.includes('@')) {
      setFormError('Enter a name and a valid email.')
      return
    }
    setFormError('')
    if (editing) {
      updateUser(editing.id, {
        name: draft.name.trim(),
        email: draft.email.trim(),
        role: draft.role,
        team: draft.team,
        city: draft.city,
      })
    } else {
      inviteUser(draft)
    }
    setCreating(false)
    setEditing(null)
  }

  return (
    <div>
      <PageHeader
        title="Users & Teams"
        subtitle="Roles, permissions, and regional team structure."
        action={
          <PrimaryButton
            onClick={() => {
              setEditing(null)
              setDraft({ name: '', email: '', role: 'Sales Lead', team: 'Sales', city: 'Karachi' })
              setCreating(true)
            }}
          >
            <Plus className="h-4 w-4" />
            Create User
          </PrimaryButton>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Team Members" value={String(teamUsers.length)} hint="across 5 teams" />
        <StatCard
          label="Active Now"
          value={String(teamUsers.filter((user) => user.status === 'Active').length)}
          hint="active accounts"
        />
        <StatCard
          label="Pending Invites"
          value={String(teamUsers.filter((user) => user.status === 'Invited').length)}
          hint="awaiting acceptance"
        />
        <StatCard label="Cities Covered" value="3" hint="KHI · LHE · ISB" />
      </div>

      <Panel>
        <div className="px-4 pt-2">
          <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
        </div>

        {activeTab === 'Users' ? (
          <>
            <div className="flex flex-wrap items-end gap-3 border-b border-border px-4 py-4">
              <SelectField
                label="Team"
                value={team}
                onChange={setTeam}
                options={[
                  'All Teams',
                  'Leadership',
                  'Sales',
                  'Operations',
                  'Logistics',
                  'Finance',
                ]}
              />
              <div className="ml-auto w-full max-w-xs">
                <p className="mb-1 text-xs font-medium text-muted">Search</p>
                <SearchInput
                  placeholder="Search name, email, or role..."
                  value={query}
                  onChange={setQuery}
                />
              </div>
            </div>

            <DataTable
              rows={filtered}
              rowKey={(row) => row.id}
              columns={[
                {
                  key: 'user',
                  header: 'User',
                  render: (row) => (
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                        <UserRound className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-semibold">{row.name}</p>
                        <p className="text-xs text-muted">{row.email}</p>
                      </div>
                    </div>
                  ),
                },
                { key: 'role', header: 'Role', render: (row) => row.role },
                { key: 'team', header: 'Team', render: (row) => row.team },
                { key: 'city', header: 'City', render: (row) => row.city },
                {
                  key: 'active',
                  header: 'Last Active',
                  render: (row) => (
                    <span className="text-muted">{row.lastActive}</span>
                  ),
                },
                {
                  key: 'status',
                  header: 'Status',
                  render: (row) => <StatusBadge status={row.status} />,
                },
                {
                  key: 'actions',
                  header: '',
                  className: 'w-16',
                  render: (row) => (
                    <RowMenu
                      onEdit={() => {
                        setCreating(false)
                        setEditing(row)
                        setDraft({
                          name: row.name,
                          email: row.email,
                          role: row.role,
                          team: row.team,
                          city: row.city,
                        })
                      }}
                      onDelete={() => {
                        if (window.confirm(`Remove ${row.name}?`)) deleteUser(row.id)
                      }}
                    />
                  ),
                },
              ]}
            />
          </>
        ) : activeTab === 'Teams' ? (
          <div className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-3">
            {teamCards.map((t) => (
              <div key={t.name} className="rounded-xl border border-border p-4">
                <p className="font-semibold">{t.name}</p>
                <p className="mt-1 text-xs text-muted">{t.focus}</p>
                <p className="mt-3 text-sm font-medium text-brand-700">
                  {t.members} member{t.members === 1 ? '' : 's'}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <DataTable
            rows={roleRows}
            rowKey={(row) => row.role}
            columns={[
              {
                key: 'role',
                header: 'Role',
                render: (row) => <span className="font-semibold">{row.role}</span>,
              },
              { key: 'access', header: 'Access', render: (row) => row.access },
              { key: 'seats', header: 'Seats', render: (row) => row.seats },
            ]}
          />
        )}
      </Panel>

      <Modal
        open={creating || editing !== null}
        title={editing ? `Edit ${editing.name}` : 'Create user'}
        onClose={() => {
          setCreating(false)
          setEditing(null)
        }}
        submitLabel={editing ? 'Save' : 'Create User'}
        onSubmit={saveUser}
      >
        {formError ? <p className="text-sm text-rose-600">{formError}</p> : null}
        <Field label="Name">
          <input
            className={fieldClass}
            value={draft.name}
            onChange={(event) => setDraft({ ...draft, name: event.target.value })}
          />
        </Field>
        <Field label="Email">
          <input
            className={fieldClass}
            type="email"
            value={draft.email}
            onChange={(event) => setDraft({ ...draft, email: event.target.value })}
          />
        </Field>
        <Field label="Role">
          <select
            className={fieldClass}
            value={draft.role}
            onChange={(event) => setDraft({ ...draft, role: event.target.value })}
          >
            {roleOptions.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
        <Field label="Team">
          <select
            className={fieldClass}
            value={draft.team}
            onChange={(event) => setDraft({ ...draft, team: event.target.value })}
          >
            {teams.map((item) => (
              <option key={item.name}>{item.name}</option>
            ))}
          </select>
        </Field>
        <Field label="City">
          <select
            className={fieldClass}
            value={draft.city}
            onChange={(event) => setDraft({ ...draft, city: event.target.value })}
          >
            {['Karachi', 'Lahore', 'Islamabad'].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
      </Modal>
    </div>
  )
}
