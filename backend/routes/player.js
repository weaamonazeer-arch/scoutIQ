const express = require('express');
const { body, validationResult } = require('express-validator');
const { PrismaClient } = require('@prisma/client');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

router.get('/profile', authMiddleware, roleMiddleware(['PLAYER']), async (req, res) => {
  try {
    const player = await prisma.player.findUnique({
      where: { userId: req.user.id },
      include: {
        matches: {
          orderBy: { matchDate: 'desc' },
          take: 10
        }
      }
    });

    if (!player) {
      return res.status(404).json({ error: 'Player profile not found' });
    }

    const totalMatches = await prisma.match.count({
      where: { playerId: player.id }
    });

    const avgStats = await prisma.match.aggregate({
      where: { playerId: player.id },
      _avg: {
        skillScore: true,
        consistencyScore: true,
        disciplineScore: true,
        improvementScore: true,
        adr: true,
        kills: true,
        deaths: true,
        headshotPercent: true,
        winRate: true
      }
    });

    res.json({
      player,
      totalMatches,
      averageStats: avgStats._avg
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/profile', authMiddleware, roleMiddleware(['PLAYER']), [
  body('nickname').optional().trim().isLength({ min: 1 }),
  body('fullName').optional().trim(),
  body('age').optional().isInt({ min: 12, max: 50 }),
  body('nationality').optional().trim(),
  body('country').optional().trim(),
  body('city').optional().trim(),
  body('role').optional().isIn(['Entry', 'Support', 'AWPer', 'IGL', 'Lurker']),
  body('steamId').optional().trim(),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const player = await prisma.player.update({
      where: { userId: req.user.id },
      data: req.body
    });

    res.json({ player });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/matches', authMiddleware, roleMiddleware(['PLAYER']), async (req, res) => {
  try {
    const player = await prisma.player.findUnique({
      where: { userId: req.user.id }
    });

    if (!player) {
      return res.status(404).json({ error: 'Player profile not found' });
    }

    const matches = await prisma.match.findMany({
      where: { playerId: player.id },
      orderBy: { matchDate: 'desc' },
      take: parseInt(req.query.limit) || 50
    });

    res.json({ matches });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/analytics', authMiddleware, roleMiddleware(['PLAYER']), async (req, res) => {
  try {
    const player = await prisma.player.findUnique({
      where: { userId: req.user.id }
    });

    if (!player) {
      return res.status(404).json({ error: 'Player profile not found' });
    }

    const matches = await prisma.match.findMany({
      where: { playerId: player.id },
      orderBy: { matchDate: 'desc' },
      take: 20
    });

    const analytics = matches.map(match => ({
      matchDate: match.matchDate,
      adr: match.adr,
      kdRatio: match.deaths > 0 ? match.kills / match.deaths : match.kills,
      headshotPercent: match.headshotPercent,
      skillScore: match.skillScore,
      consistencyScore: match.consistencyScore,
      disciplineScore: match.disciplineScore
    }));

    res.json({ analytics });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
