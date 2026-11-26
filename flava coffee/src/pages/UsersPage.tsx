import { useMemo, useState } from 'react'
import { MobileHeader } from '../components/mobile/MobileHeader'
import {
  Card,
  Chip,
  SearchBar,
  StatusPill,
  statusTone,
} from '../components/mobile/ui'
import { useOps } from '../store/OpsProvider'

export function UsersPage() {
  const { data } = useOps()
  const teamUsers = data.users
  const [team, setTeam] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return teamUsers.filter((u) => {
      const matchTeam = team === 'All' || u.team === team
      const q = query.toLowerCase()
      const matchQuery =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q)
      return matchTeam && matchQuery
    })
  }, [teamUsers, team, query])

  return (
    <div className="safe-bottom">
      <MobileHeader title="Users & Teams" subtitle="People across cities" showBack />

      <div className="space-y-3 px-4 py-4">
        <SearchBar value={query} onChange={setQuery} placeholder="Search people..." />
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {['All', 'Sales', 'Operations', 'Logistics', 'Finance', 'Leadership'].map(
            (c) => (
              <Chip
                key={c}
                label={c}
                active={team === c}
                onClick={() => setTeam(c)}
              />
            ),
          )}
        </div>

        <div className="space-y-2.5">
          {filtered.map((u) => (
            <Card key={u.id} className="flex items-center gap-3 p-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                {u.name
                  .split(' ')
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join('')}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-bold">{u.name}</p>
                  <StatusPill label={u.status} tone={statusTone(u.status)} />
                </div>
                <p className="mt-0.5 text-[11px] text-muted">
                  {u.role} · {u.city}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
