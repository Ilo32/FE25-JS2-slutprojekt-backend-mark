import { Router, Request, Response } from 'express';
import { ColumnService } from '../services/columnService';

const router: Router = Router();

// GET all columns
router.get('/', async (req: Request, res: Response) => {
    try {
        const columns = await ColumnService.getAll();
        res.json({ success: true, data: columns });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to fetch columns' });
    }
});

// GET column by ID
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const column = await ColumnService.getById(req.params.id);
        if (!column) {
            return res.status(404).json({ success: false, error: 'Column not found' });
        }
        res.json({ success: true, data: column });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to fetch column' });
    }
});

// POST create new column
router.post('/', async (req: Request, res: Response) => {
    try {
        const { name, position } = req.body;
        if (!name || position === undefined) {
            return res.status(400).json({ success: false, error: 'Missing required fields' });
        }

        const newColumn = await ColumnService.create({
            name,
            position,
        });
        res.status(201).json({ success: true, data: newColumn });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to create column' });
    }
});

// PUT update column
router.put('/:id', async (req: Request, res: Response) => {
    try {
        const updatedColumn = await ColumnService.update(req.params.id, req.body);
        if (!updatedColumn) {
            return res.status(404).json({ success: false, error: 'Column not found' });
        }
        res.json({ success: true, data: updatedColumn });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to update column' });
    }
})

// DELETE delete column
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const deleted = await ColumnService.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Column not found' });
    }
    res.json({ success: true, message: 'Column deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete column' });
  }
});

export default router;