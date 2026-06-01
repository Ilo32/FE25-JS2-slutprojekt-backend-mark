import { Router, Request, Response } from 'express';
import { CardService } from '../services/cardService';

const router: Router = Router();

// GET all cards
router.get('/', async (req: Request, res: Response) => {
  try {
    const cards = await CardService.getAll();
    res.json({ success: true, data: cards });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch cards' });
  }
});

// GET card by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const card = await CardService.getById(req.params.id);
    if (!card) {
      return res.status(404).json({ success: false, error: 'Card not found' });
    }
    res.json({ success: true, data: card });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch card' });
  }
});

// GET cards by column ID
router.get('/column/:columnId', async (req: Request, res: Response) => {
  try {
    const cards = await CardService.getByColumnId(req.params.columnId);
    res.json({ success: true, data: cards });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch cards' });
  }
});

// POST create new card
router.post('/', async (req: Request, res: Response) => {
  try {
    const { title, description, priority, columnId, category } = req.body;
    
    if (!title || !columnId) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }

    console.log(req.body)

    const newCard = await CardService.create({
      title,
      description,
      priority,
      columnId,
      category,
    });
    res.status(201).json({ success: true, data: newCard });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to create card' });
  }
});

// PUT update card
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const updatedCard = await CardService.update(req.params.id, req.body);
    if (!updatedCard) {
      return res.status(404).json({ success: false, error: 'Card not found' });
    }
    res.json({ success: true, data: updatedCard });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to update card' });
  }
});

// DELETE card
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const deleted = await CardService.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Card not found' });
    }
    res.json({ success: true, message: 'Card deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete card' });
  }
});

export default router;
