const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

router.get('/players', authMiddleware, roleMiddleware(['CLUB']), async (req, res) => {
  try {
    const {
      search,
      minAge,
      maxAge,
      nationality,
      country,
      role,
      minMatches,
      minSkillScore,
      minConsistency,
      minDiscipline,
      minADR,
      minHeadshotPercent,
      minClutchWinRate,
      minUtilityDamage,
      sortBy = 'skillScore',
      sortOrder = 'desc',
      page = 1,
      limit = 20
    } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where = {
      player: {
        ...(search && {
          OR: [
            { nickname: { contains: search, mode: 'insensitive' } },
            { steamId: { contains: search, mode: 'insensitive' } },
            { country: { contains: search, mode: 'insensitive' } }
          ]
        }),
        ...(minAge && { age: { gte: parseInt(minAge) } }),
        ...(maxAge && { age: { lte: parseInt(maxAge) } }),
        ...(nationality && { nationality: { contains: nationality, mode: 'insensitive' } }),
        ...(country && { country: { contains: country, mode: 'insensitive' } }),
        ...(role && { role: { contains: role, mode: 'insensitive' } })
      }
    };

    const havingConditions = [];
    if (minMatches) havingConditions.push(`totalMatches >= ${parseInt(minMatches)}`);
    if (minSkillScore) havingConditions.push(`avgSkillScore >= ${parseFloat(minSkillScore)}`);
    if (minConsistency) havingConditions.push(`avgConsistency >= ${parseFloat(minConsistency)}`);
    if (minDiscipline) havingConditions.push(`avgDiscipline >= ${parseFloat(minDiscipline)}`);
    if (minADR) havingConditions.push(`avgADR >= ${parseFloat(minADR)}`);
    if (minHeadshotPercent) havingConditions.push(`avgHeadshotPercent >= ${parseFloat(minHeadshotPercent)}`);
    if (minClutchWinRate) havingConditions.push(`avgClutchWinRate >= ${parseFloat(minClutchWinRate)}`);
    if (minUtilityDamage) havingConditions.push(`avgUtilityDamage >= ${parseFloat(minUtilityDamage)}`);

    const players = await prisma.player.findMany({
      where: where.player,
      include: {
        matches: {
          orderBy: { matchDate: 'desc' },
          take: 1
        },
        _count: {
          select: { matches: true }
        }
      },
      skip,
      take: parseInt(limit)
    });

    const playersWithStats = await Promise.all(
      players.map(async (player) => {
        const stats = await prisma.match.aggregate({
          where: { playerId: player.id },
          _avg: {
            skillScore: true,
            consistencyScore: true,
            disciplineScore: true,
            adr: true,
            headshotPercent: true,
            clutchWinRate: true,
            utilityDamage: true,
            kills: true,
            deaths: true,
            winRate: true
          },
          _count: true
        });

        const avgStats = stats._avg;
        const totalMatches = stats._count;

        if (havingConditions.length > 0) {
          const conditions = havingConditions.map(condition => {
            if (condition.includes('totalMatches')) return totalMatches >= parseInt(condition.split('>= ')[1]);
            if (condition.includes('avgSkillScore')) return (avgStats.skillScore || 0) >= parseFloat(condition.split('>= ')[1]);
            if (condition.includes('avgConsistency')) return (avgStats.consistencyScore || 0) >= parseFloat(condition.split('>= ')[1]);
            if (condition.includes('avgDiscipline')) return (avgStats.disciplineScore || 0) >= parseFloat(condition.split('>= ')[1]);
            if (condition.includes('avgADR')) return (avgStats.adr || 0) >= parseFloat(condition.split('>= ')[1]);
            if (condition.includes('avgHeadshotPercent')) return (avgStats.headshotPercent || 0) >= parseFloat(condition.split('>= ')[1]);
            if (condition.includes('avgClutchWinRate')) return (avgStats.clutchWinRate || 0) >= parseFloat(condition.split('>= ')[1]);
            if (condition.includes('avgUtilityDamage')) return (avgStats.utilityDamage || 0) >= parseFloat(condition.split('>= ')[1]);
            return true;
          });
          
          if (!conditions.every(Boolean)) return null;
        }

        return {
          ...player,
          totalMatches,
          avgStats: {
            skillScore: avgStats.skillScore || 0,
            consistencyScore: avgStats.consistencyScore || 0,
            disciplineScore: avgStats.disciplineScore || 0,
            adr: avgStats.adr || 0,
            headshotPercent: avgStats.headshotPercent || 0,
            clutchWinRate: avgStats.clutchWinRate || 0,
            utilityDamage: avgStats.utilityDamage || 0,
            kdRatio: avgStats.deaths > 0 ? avgStats.kills / avgStats.deaths : avgStats.kills || 0,
            winRate: avgStats.winRate || 0
          },
          lastMatchDate: player.matches[0]?.matchDate || null
        };
      })
    );

    const filteredPlayers = playersWithStats.filter(Boolean);

    const validSortFields = ['skillScore', 'consistencyScore', 'disciplineScore', 'adr', 'kdRatio', 'winRate', 'nickname'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'skillScore';
    
    filteredPlayers.sort((a, b) => {
      let aValue, bValue;
      
      if (sortField === 'nickname') {
        aValue = a.nickname.toLowerCase();
        bValue = b.nickname.toLowerCase();
      } else {
        aValue = a.avgStats[sortField] || 0;
        bValue = b.avgStats[sortField] || 0;
      }
      
      if (sortOrder === 'desc') {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      } else {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      }
    });

    const total = filteredPlayers.length;
    const paginatedPlayers = filteredPlayers.slice(skip, skip + parseInt(limit));

    res.json({
      players: paginatedPlayers,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/player/:id', authMiddleware, roleMiddleware(['CLUB']), async (req, res) => {
  try {
    const player = await prisma.player.findUnique({
      where: { id: req.params.id },
      include: {
        user: {
          select: { email: true }
        },
        matches: {
          orderBy: { matchDate: 'desc' },
          take: 20
        }
      }
    });

    if (!player) {
      return res.status(404).json({ error: 'Player not found' });
    }

    const stats = await prisma.match.aggregate({
      where: { playerId: player.id },
      _avg: {
        skillScore: true,
        consistencyScore: true,
        disciplineScore: true,
        improvementScore: true,
        adr: true,
        headshotPercent: true,
        clutchWinRate: true,
        utilityDamage: true,
        kills: true,
        deaths: true,
        winRate: true,
        quitRate: true,
        tiltIndex: true
      },
      _count: true
    });

    const recentMatches = player.matches.slice(0, 10);
    const olderMatches = await prisma.match.findMany({
      where: { 
        playerId: player.id,
        matchDate: { lt: recentMatches[recentMatches.length - 1]?.matchDate || new Date() }
      },
      orderBy: { matchDate: 'desc' },
      take: 10
    });

    res.json({
      player,
      stats: {
        totalMatches: stats._count,
        averages: stats._avg
      },
      recentMatches,
      olderMatches
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/shortlist', authMiddleware, roleMiddleware(['CLUB']), async (req, res) => {
  try {
    const { playerId, note } = req.body;

    const existing = await prisma.clubShortlist.findUnique({
      where: {
        clubUserId_playerId: {
          clubUserId: req.user.id,
          playerId
        }
      }
    });

    if (existing) {
      return res.status(400).json({ error: 'Player already in shortlist' });
    }

    const shortlist = await prisma.clubShortlist.create({
      data: {
        clubUserId: req.user.id,
        playerId,
        note: note || ''
      },
      include: {
        player: true
      }
    });

    res.json({ shortlist });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/shortlist', authMiddleware, roleMiddleware(['CLUB']), async (req, res) => {
  try {
    const shortlist = await prisma.clubShortlist.findMany({
      where: { clubUserId: req.user.id },
      include: {
        player: {
          include: {
            matches: {
              orderBy: { matchDate: 'desc' },
              take: 1
            },
            _count: {
              select: { matches: true }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    const shortlistWithStats = await Promise.all(
      shortlist.map(async (item) => {
        const stats = await prisma.match.aggregate({
          where: { playerId: item.player.id },
          _avg: {
            skillScore: true,
            consistencyScore: true,
            disciplineScore: true,
            adr: true
          }
        });

        return {
          ...item,
          player: {
            ...item.player,
            avgStats: {
              skillScore: stats._avg.skillScore || 0,
              consistencyScore: stats._avg.consistencyScore || 0,
              disciplineScore: stats._avg.disciplineScore || 0,
              adr: stats._avg.adr || 0
            },
            lastMatchDate: item.player.matches[0]?.matchDate || null
          }
        };
      })
    );

    res.json({ shortlist: shortlistWithStats });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/shortlist/:playerId', authMiddleware, roleMiddleware(['CLUB']), async (req, res) => {
  try {
    await prisma.clubShortlist.delete({
      where: {
        clubUserId_playerId: {
          clubUserId: req.user.id,
          playerId: req.params.playerId
        }
      }
    });

    res.json({ message: 'Player removed from shortlist' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
