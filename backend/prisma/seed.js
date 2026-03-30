const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const { generateRealisticMatchStats } = require('../utils/scoring');

const prisma = new PrismaClient();

const playerNames = [
  { nickname: 'Scream', fullName: 'Niko Kovač', nationality: 'Croatian', country: 'Croatia', city: 'Zagreb', role: 'AWPer' },
  { nickname: 'ZywOo', fullName: 'Mathieu Herbaut', nationality: 'French', country: 'France', city: 'Lille', role: 'AWPer' },
  { nickname: 's1mple', fullName: 'Oleksandr Kostyliev', nationality: 'Ukrainian', country: 'Ukraine', city: 'Kyiv', role: 'AWPer' },
  { nickname: 'NiKo', fullName: 'Nikola Kovač', nationality: 'Bosnian', country: 'Bosnia', city: 'Sarajevo', role: 'Entry' },
  { nickname: 'Sh1ro', fullName: 'Dmitry Sokolov', nationality: 'Russian', country: 'Russia', city: 'Moscow', role: 'Support' },
  { nickname: 'device', fullName: 'Nicolai Reedtz', nationality: 'Danish', country: 'Denmark', city: 'Copenhagen', role: 'AWPer' },
  { nickname: 'ropz', fullName: 'Robin Kool', nationality: 'Estonian', country: 'Estonia', city: 'Tallinn', role: 'Lurker' },
  { nickname: 'Twistzz', fullName: 'Russel Van Dulken', nationality: 'Canadian', country: 'Canada', city: 'Vancouver', role: 'Support' },
  { nickname: 'Broky', fullName: 'Helvijs Saukants', nationality: 'Latvian', country: 'Latvia', city: 'Riga', role: 'AWPer' },
  { nickname: 'Magisk', fullName: 'Emil Reif', nationality: 'Danish', country: 'Denmark', city: 'Aarhus', role: 'Support' }
];

const clubUser = {
  email: 'club@scouitq.com',
  password: 'club123',
  fullName: 'Scout Esports Club'
};

async function seed() {
  try {
    console.log('Starting seed...');

    await prisma.match.deleteMany();
    await prisma.clubShortlist.deleteMany();
    await prisma.player.deleteMany();
    await prisma.user.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const clubPasswordHash = await bcrypt.hash(clubUser.password, salt);

    const club = await prisma.user.create({
      data: {
        email: clubUser.email,
        passwordHash: clubPasswordHash,
        role: 'CLUB'
      }
    });

    console.log('Created club user');

    for (let i = 0; i < playerNames.length; i++) {
      const playerData = playerNames[i];
      const email = `player${i + 1}@scouitq.com`;
      const password = 'player123';
      const passwordHash = await bcrypt.hash(password, salt);

      const user = await prisma.user.create({
        data: {
          email,
          passwordHash,
          role: 'PLAYER',
          player: {
            create: {
              nickname: playerData.nickname,
              fullName: playerData.fullName,
              age: Math.floor(Math.random() * 8) + 18,
              nationality: playerData.nationality,
              country: playerData.country,
              city: playerData.city,
              role: playerData.role,
              steamId: `7656119${Math.floor(Math.random() * 100000000)}`
            }
          }
        },
        include: { player: true }
      });

      const numMatches = Math.floor(Math.random() * 15) + 5;
      
      for (let j = 0; j < numMatches; j++) {
        const matchStats = generateRealisticMatchStats();
        const matchDate = new Date();
        matchDate.setDate(matchDate.getDate() - Math.floor(Math.random() * 90));

        await prisma.match.create({
          data: {
            playerId: user.player.id,
            matchDate,
            ...matchStats
          }
        });
      }

      console.log(`Created player: ${playerData.nickname} with ${numMatches} matches`);
    }

    console.log('Seed completed successfully!');
    console.log(`Club login: ${clubUser.email} / ${clubUser.password}`);
    console.log('Player logins: player1@scouitq.com / player123, player2@scouitq.com / player123, etc.');

  } catch (error) {
    console.error('Seed error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
