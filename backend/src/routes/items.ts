import { Router } from 'express';
import { listItems, getItem, createItem, updateItem, deleteItem } from '../controllers/itemController';
import { requireAuth } from '../middleware/auth';

const router = Router();
router.get('/', listItems);
router.get('/:id', getItem);
router.post('/', requireAuth, createItem);
router.put('/:id', requireAuth, updateItem);
router.delete('/:id', requireAuth, deleteItem);
export default router;
