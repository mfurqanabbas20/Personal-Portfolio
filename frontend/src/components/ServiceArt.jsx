import { LuArrowRight, LuCheck, LuCreditCard, LuDatabase, LuGlobe, LuKeyRound, LuMail, LuServer } from 'react-icons/lu'
import linkbridge from '../assets/projects/linkbridge-wide.webp'
import makhdoomak from '../assets/projects/makhdoomak-mobile.webp'
import react from '../assets/skills/react.png'
import node from '../assets/skills/node.png'
import mongodb from '../assets/skills/mongodb.png'
import docker from '../assets/skills/docker.png'

// Every drawing is sized in cqw, so it scales with the media box it sits in.
const shadow = 'shadow-[0_5cqw_10cqw_-2cqw_rgb(60_14_0/0.55)]'

const Dots = () => (
  <span className="flex gap-[1cqw]">
    {[0, 1, 2].map((i) => (
      <i key={i} className="size-[1.7cqw] rounded-full bg-current opacity-25" />
    ))}
  </span>
)

const Browser = ({ image, url }) => (
  <div className={`absolute top-[11%] left-[9%] h-full w-full overflow-hidden rounded-tl-[2cqw] bg-white ${shadow}`}>
    <div className="flex h-[7cqw] items-center gap-[2.5cqw] px-[2.5cqw] text-ink">
      <Dots />
      <span className="rounded-full bg-chip px-[2.5cqw] py-[0.6cqw] text-[2.7cqw] leading-tight text-stone">{url}</span>
    </div>
    <img src={image} alt="" loading="lazy" className="min-h-[60cqw] w-full object-cover object-left-top" />
  </div>
)

const Panel = ({ title, children, className = '' }) => (
  <div className={`overflow-hidden rounded-[1.6cqw] bg-[#17110d] text-[#f5ebe3] ${shadow} ${className}`}>
    <div className="flex items-center justify-between border-b border-white/10 px-[3.5cqw] py-[2.4cqw] text-[2.9cqw] text-white/65">
      {title}
      <Dots />
    </div>
    {children}
  </div>
)

const Center = ({ children }) => <div className="absolute inset-0 grid place-items-center px-[8cqw] pb-[5cqw]">{children}</div>

// Tiny highlighter: "quoted" text is peach, words before a colon are orange
const Code = ({ lines, className = '' }) => (
  <pre className={`px-[3.5cqw] py-[3cqw] font-mono text-[3cqw] leading-[1.65] ${className}`}>
    {lines.map((line, i) => (
      <span key={i} className="block">
        {line.split(/('[^']*'|"[^"]*"|\b(?:async|await|const|return|new|class|def|self)\b|@\w+)/).map((part, k) => (
          <span key={k} className={/^['"]/.test(part) ? 'text-[#ffc08f]' : k % 2 ? 'text-[#ff7a3d]' : ''}>
            {part}
          </span>
        ))}
        {line === '' && ' '}
      </span>
    ))}
  </pre>
)

const Responsive = () => (
  <>
    <div className={`absolute top-[16%] left-[7%] w-[74%] overflow-hidden rounded-[1.6cqw] border-[1.2cqw] border-[#17110d] bg-white ${shadow}`}>
      <img src={linkbridge} alt="" loading="lazy" className="block w-full" />
    </div>
    <div className={`absolute right-[7%] bottom-[-6%] h-[74%] w-[29%] overflow-hidden rounded-[4cqw] border-[1.2cqw] border-[#17110d] bg-white ${shadow}`}>
      <img src={makhdoomak} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
    </div>
  </>
)

const Request = () => (
  <Center>
    <Panel
      className="w-full"
      title={
        <span className="flex items-center gap-[2cqw] font-mono">
          <b className="bg-signal px-[1.6cqw] py-[0.5cqw] font-semibold text-ink">POST</b>/api/bookings
        </span>
      }
    >
      <Code lines={['{', '  "service": "AC repair",', '  "payment": "card",', '  "promo": "WELCOME10"', '}']} />
      <p className="flex items-center gap-[2cqw] border-t border-white/10 px-[3.5cqw] py-[2.6cqw] font-mono text-[3cqw]">
        <span className="grid size-[4.4cqw] place-items-center rounded-full bg-[#3ecf8e] text-ink">
          <LuCheck className="size-[3cqw]" strokeWidth={3} />
        </span>
        201 Created
      </p>
    </Panel>
  </Center>
)

const Box = ({ icon, label, dark }) => (
  <div
    className={`flex items-center gap-[2.2cqw] rounded-[1.4cqw] px-[3cqw] py-[2.6cqw] text-[3.3cqw] font-semibold tracking-[-0.02em] ${shadow} ${
      dark ? 'bg-[#17110d] text-white' : 'bg-white text-ink'
    }`}
  >
    <span className="shrink-0 text-[4.6cqw] text-signal">{icon}</span>
    {label}
  </div>
)

const ApiServices = () => (
  <Center>
    <div className="flex w-full items-center justify-between">
      <Box icon={<LuServer />} label="REST API" dark />
      <svg viewBox="0 0 100 160" className="h-[46cqw] flex-1 text-white" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="5 4">
        <path d="M0 80H100M0 80C60 80 40 20 100 20M0 80C60 80 40 140 100 140" />
      </svg>
      <div className="flex flex-col gap-[6cqw]">
        <Box icon={<LuKeyRound />} label="Auth" />
        <Box icon={<LuCreditCard />} label="Payments" />
        <Box icon={<LuMail />} label="Email" />
      </div>
    </div>
  </Center>
)

const NestExample = () => (
  <Center>
    <Panel className="w-full" title="bookings.controller.ts">
      <Code
        lines={[
          "@Controller('bookings')",
          'class BookingsController {',
          '',
          "  @Post()",
          "  @Roles('customer')",
          '  async create(@Body() dto) {',
          '    return this.bookings.create(dto)',
          '  }',
          '}',
        ]}
      />
    </Panel>
  </Center>
)

const DjangoExample = () => (
  <Center>
    <Panel className="w-full" title="requests/views.py">
      <Code
        lines={[
          'class RequestViewSet(ModelViewSet):',
          '    queryset = Request.objects.all()',
          '    permission_classes = [IsAuthenticated]',
          '',
          '    def perform_create(self, serializer):',
          '        sar = serializer.save()',
          '        collect_data.delay(sar.id)',
        ]}
      />
    </Panel>
  </Center>
)

const layers = [
  { icon: react, name: 'Interface', text: 'React, Next.js' },
  { icon: node, name: 'API', text: 'Node, NestJS, Django' },
  { icon: mongodb, name: 'Data', text: 'MongoDB, PostgreSQL' },
]

const Layers = () => (
  <Center>
    <div className="flex w-full flex-col gap-[2.6cqw]">
      {layers.map((l, i) => (
        <div
          key={l.name}
          className={`flex w-[84%] items-center gap-[3.5cqw] rounded-[1.6cqw] bg-white px-[3.5cqw] py-[3cqw] text-ink ${shadow}`}
          style={{ marginLeft: `${i * 8}%` }}
        >
          <img src={l.icon} alt="" className="size-[9cqw] object-contain" />
          <span>
            <span className="block text-[4.4cqw] leading-tight font-bold tracking-[-0.03em]">{l.name}</span>
            <span className="text-[3.1cqw] text-stone">{l.text}</span>
          </span>
        </div>
      ))}
    </div>
  </Center>
)

const Table = ({ name, rows, className }) => (
  <div className={`absolute w-[36%] overflow-hidden rounded-[1.4cqw] bg-white text-ink ${shadow} ${className}`}>
    <p className="flex items-center gap-[1.6cqw] bg-[#17110d] px-[2.6cqw] py-[1.9cqw] text-[3.2cqw] font-semibold text-white">
      <LuDatabase className="size-[3.2cqw] text-signal" />
      {name}
    </p>
    {rows.map(([col, type]) => (
      <p key={col} className="flex justify-between border-t border-ink/10 px-[2.6cqw] py-[1.5cqw] font-mono text-[2.7cqw]">
        {col}
        <span className="text-stone">{type}</span>
      </p>
    ))}
  </div>
)

const Schema = () => (
  <>
    <svg viewBox="0 0 100 75" className="absolute inset-0 h-full w-full text-white" fill="none" stroke="currentColor" strokeWidth="0.6">
      <path d="M43 23H50V36H57M43 58H50V43H57" />
    </svg>
    <Table name="users" className="top-[10%] left-[7%]" rows={[['id', 'uuid'], ['email', 'text'], ['role', 'enum']]} />
    <Table name="products" className="top-[53%] left-[7%]" rows={[['id', 'uuid'], ['price', 'numeric']]} />
    <Table name="orders" className="top-[25%] right-[7%]" rows={[['id', 'uuid'], ['user_id', 'fk'], ['product_id', 'fk'], ['status', 'enum']]} />
  </>
)

const Pipeline = () => (
  <Center>
    <Panel className="w-full" title="deploy.yml">
      <ol className="flex flex-col gap-[1cqw] p-[3.5cqw]">
        {['Install & lint', 'Run tests', 'Build Docker image', 'Deploy to AWS'].map((step) => (
          <li key={step} className="flex items-center gap-[2.4cqw] py-[1.4cqw] text-[3.6cqw] font-medium">
            <span className="grid size-[5cqw] place-items-center rounded-full bg-[#3ecf8e] text-ink">
              <LuCheck className="size-[3.2cqw]" strokeWidth={3} />
            </span>
            {step}
            <LuArrowRight className="ml-auto size-[3.6cqw] text-white/40" />
          </li>
        ))}
      </ol>
    </Panel>
  </Center>
)

const Containers = () => (
  <Center>
    <div className={`w-full rounded-[1.6cqw] bg-white p-[4cqw] text-ink ${shadow}`}>
      <div className="flex items-center gap-[2.4cqw] text-[4cqw] font-bold tracking-[-0.03em]">
        <img src={docker} alt="" className="size-[9cqw] object-contain" />
        docker compose up
      </div>
      <div className="mt-[3.5cqw] grid grid-cols-3 gap-[2cqw]">
        {[
          [<LuGlobe key="i" />, 'web', ':3000'],
          [<LuServer key="i" />, 'api', ':4000'],
          [<LuDatabase key="i" />, 'db', ':5432'],
        ].map(([icon, name, port]) => (
          <div key={name} className="bg-chip p-[3cqw]">
            <span className="block text-[6cqw] text-signal">{icon}</span>
            <p className="mt-[5cqw] text-[3.8cqw] leading-tight font-bold">{name}</p>
            <p className="font-mono text-[2.9cqw] text-stone">{port}</p>
          </div>
        ))}
      </div>
    </div>
  </Center>
)

const art = {
  responsive: Responsive,
  request: Request,
  services: ApiServices,
  nest: NestExample,
  django: DjangoExample,
  layers: Layers,
  schema: Schema,
  pipeline: Pipeline,
  containers: Containers,
}

const ServiceArt = ({ slide }) => {
  const Art = art[slide.art]
  return (
    <div
      className="@container relative h-full overflow-hidden"
      style={{ background: 'radial-gradient(90% 80% at 85% 5%, #ffb067, transparent 70%), linear-gradient(150deg, #f2661f, #b5350c)' }}
    >
      {Art ? <Art /> : <Browser image={slide.image} url={slide.url} />}
    </div>
  )
}

export default ServiceArt
