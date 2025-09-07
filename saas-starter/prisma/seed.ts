import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const org = await prisma.organization.upsert({
    where: { subdomain: 'acme' },
    update: {},
    create: { name: 'Acme Inc.', subdomain: 'acme' }
  })

  const passwordHash = await bcrypt.hash('Password123!', 10)

  const user = await prisma.user.upsert({
    where: { email: 'admin@acme.com' },
    update: {},
    create: {
      email: 'admin@acme.com',
      name: 'Acme Admin',
      passwordHash,
      role: 'ADMIN',
      orgId: org.id
    }
  })

  await prisma.project.createMany({
    data: [
      { name: 'Launch Website', orgId: org.id },
      { name: 'Mobile App', orgId: org.id, status: 'on_hold' }
    ]
  })

  await prisma.subscription.upsert({
    where: { id: org.id },
    update: {},
    create: { orgId: org.id, plan: 'free', status: 'active' }
  })

  console.log({ org, user })
}

main().catch(e => {
  console.error(e)
  process.exit(1)
}).finally(async () => {
  await prisma.$disconnect()
})
