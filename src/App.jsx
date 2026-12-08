import { useState } from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Lista from './components/Lista/Lista'
import Alert from './components/Alert/Alert'
import Input from './components/Input/Input'
import Button from './components/Button/Button'

const membrosIniciais = [
  {
    id: 1,
    nome: 'Aria Vento-Claro',
    classe: 'Arqueira',
    rank: 'Lendário',
    descricao: 'Nunca errou um alvo. Dorme com o arco ao lado da cama.',
  },
  {
    id: 2,
    nome: 'Bruno Martelo-Frio',
    classe: 'Guerreiro',
    rank: 'Veterano',
    descricao: 'Defende o portão da guilda desde a última grande chuva.',
  },
  {
    id: 3,
    nome: 'Lia Pena-Verde',
    classe: 'Curandeira',
    rank: 'Novato',
    descricao: 'Aprendeu a curar ontem. Já salvou três aventureiros.',
  },
]

export default function App() {
  const [membros, setMembros] = useState(membrosIniciais)
  const [nome, setNome] = useState('')
  const [classe, setClasse] = useState('')
  const [erros, setErros] = useState({})
  const [aviso, setAviso] = useState(null)

  function validar() {
    const novosErros = {}
    if (nome.trim().length < 3) {
      novosErros.nome = 'O nome precisa ter pelo menos 3 letras.'
    }
    if (!classe.trim()) {
      novosErros.classe = 'Escolha uma classe para o aventureiro.'
    }
    return novosErros
  }

  function recrutar(evento) {
    evento.preventDefault()

    const novosErros = validar()
    setErros(novosErros)

    if (Object.keys(novosErros).length > 0) {
      setAviso({ variant: 'error', texto: 'Recrutamento falhou. Corrija os campos marcados.' })
      return
    }

    const jaExiste = membros.some(
      (m) => m.nome.toLowerCase() === nome.trim().toLowerCase()
    )
    if (jaExiste) {
      setAviso({ variant: 'warning', texto: `${nome.trim()} já faz parte da guilda.` })
      return
    }

    setMembros([
      ...membros,
      {
        id: Date.now(),
        nome: nome.trim(),
        classe: classe.trim(),
        rank: 'Novato',
        descricao: 'Recém-chegado. Ainda não tem história para contar.',
      },
    ])
    setAviso({ variant: 'success', texto: `${nome.trim()} entrou na guilda!` })
    setNome('')
    setClasse('')
  }

  function remover(id) {
    setMembros(membros.filter((m) => m.id !== id))
    setAviso({ variant: 'warning', texto: 'Um aventureiro deixou a guilda.' })
  }

  return (
    <>
      <Header />

      <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-10">
        <section className="flex flex-col gap-4">
          <h2 className="font-titulo text-3xl text-pergaminho">Recrutar aventureiro</h2>

          <form
            onSubmit={recrutar}
            noValidate
            className="grid gap-4 rounded-lg border border-taverna-600 bg-taverna-700 p-5 sm:grid-cols-2"
          >
            <Input
              id="nome"
              label="Nome"
              placeholder="Ex.: Tomás Lança-Rubra"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              error={erros.nome}
            />
            <Input
              id="classe"
              label="Classe"
              placeholder="Ex.: Mago"
              value={classe}
              onChange={(e) => setClasse(e.target.value)}
              error={erros.classe}
            />
            <div className="flex gap-3 sm:col-span-2">
              <Button type="submit">Recrutar</Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setNome('')
                  setClasse('')
                  setErros({})
                  setAviso(null)
                }}
              >
                Limpar
              </Button>
            </div>
          </form>

          {aviso && <Alert variant={aviso.variant}>{aviso.texto}</Alert>}
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-titulo text-3xl text-pergaminho">
            Membros da guilda ({membros.length})
          </h2>
          {membros.length === 0 ? (
            <p className="text-pergaminho/70">
              A guilda está vazia. Recrute o primeiro aventureiro acima.
            </p>
          ) : (
            <Lista membros={membros} onRemover={remover} />
          )}
        </section>
      </main>

      <Footer />
    </>
  )
}
