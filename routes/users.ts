import { Router, Request, Response } from 'express';
import { UserService } from '../services/userService';

const router: Router = Router();

// GET all users
router.get('/', async (req: Request, res: Response) => {
  try {
    const users = await UserService.getAll();
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch users' });
  }
});

// GET user by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const user = await UserService.getById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch user' });
  }
});

// POST create new user
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, role } = req.body;
    
    if (!name || !role) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }

    const newUser = await UserService.create({
      name,
      role,
    });
    res.status(201).json({ success: true, data: newUser });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to create user' });
    console.log(error)
  }
});

// PUT update user
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const updatedUser = await UserService.update(req.params.id, req.body);
    if (!updatedUser) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    res.json({ success: true, data: updatedUser });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to update user' });
  }
});

// DELETE user
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const deleted = await UserService.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete user' });
  }
});

export default router;
