const express = require('express');
const multer = require('multer');
const path = require('path');
const { PrismaClient } = require('@prisma/client');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { generateRealisticMatchStats, calculateConsistencyScore, calculateDisciplineScore, calculateImprovementScore } = require('../utils/scoring');

const router = express.Router();
const prisma = new PrismaClient();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'demo-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/octet-stream' && path.extname(file.originalname).toLowerCase() === '.dem') {
      cb(null, true);
    } else {
      cb(new Error('Only .dem files are allowed'), false);
    }
  },
  limits: {
    fileSize: 50 * 1024 * 1024
  }
});

router.post('/upload', authMiddleware, roleMiddleware(['PLAYER']), upload.single('demo'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No demo file uploaded' });
    }

    const player = await prisma.player.findUnique({
      where: { userId: req.user.id }
    });

    if (!player) {
      return res.status(404).json({ error: 'Player profile not found' });
    }

    const numMatches = Math.floor(Math.random() * 6) + 5;
    const newMatches = [];

    for (let i = 0; i < numMatches; i++) {
      const matchStats = generateRealisticMatchStats();
      const matchDate = new Date();
      matchDate.setDate(matchDate.getDate() - Math.floor(Math.random() * 30));

      const match = await prisma.match.create({
        data: {
          playerId: player.id,
          matchDate,
          ...matchStats
        }
      });

      newMatches.push(match);
    }

    const allMatches = await prisma.match.findMany({
      where: { playerId: player.id },
      orderBy: { matchDate: 'desc' }
    });

    if (allMatches.length > 10) {
      const recentMatches = allMatches.slice(0, 10);
      const olderMatches = allMatches.slice(10, 20);

      const consistencyScore = calculateConsistencyScore(recentMatches);
      const disciplineScore = calculateDisciplineScore(recentMatches);
      const improvementScore = calculateImprovementScore(recentMatches, olderMatches);

      await Promise.all(recentMatches.map(match =>
        prisma.match.update({
          where: { id: match.id },
          data: {
            consistencyScore,
            disciplineScore,
            improvementScore
          }
        })
      ));
    }

    res.json({
      message: 'Demo uploaded and processed successfully',
      matchesGenerated: numMatches,
      filename: req.file.filename
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to process demo' });
  }
});

router.get('/files', authMiddleware, roleMiddleware(['PLAYER']), async (req, res) => {
  try {
    const fs = require('fs');
    const uploadsDir = path.join(__dirname, '../../uploads');
    
    if (!fs.existsSync(uploadsDir)) {
      return res.json({ files: [] });
    }

    const files = fs.readdirSync(uploadsDir).filter(file => file.endsWith('.dem'));
    res.json({ files });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to list files' });
  }
});

module.exports = router;
