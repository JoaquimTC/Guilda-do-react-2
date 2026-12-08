import Card from '../Card/Card'
import Badge from '../Badge/Badge'
import Button from '../Button/Button'

const badgePorRank = {
  Novato: 'default',
  Veterano: 'info',
  Lendário: 'gold',
}

export default function Lista({ membros, onRemover }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {membros.map((m) => (
        <li key={m.id}>
          <Card titulo={m.nome} descricao={m.descricao}>
            <div className="flex flex-wrap gap-2">
              <Badge variant="success">{m.classe}</Badge>
              <Badge variant={badgePorRank[m.rank]}>{m.rank}</Badge>
            </div>
            <Button
              variant="danger"
              size="sm"
              className="self-start"
              onClick={() => onRemover(m.id)}
            >
              Abandonar guilda
            </Button>
          </Card>
        </li>
      ))}
    </ul>
  )
}
