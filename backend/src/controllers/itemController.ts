// ============================================================
// 커스터마이즈 영역: 리소스 이름과 컬럼을 도메인에 맞게 바꾸세요.
// ============================================================
import { Request, Response } from 'express';
import db from '../models/db';
import { Item } from '../types';

export function listItems(req: Request, res: Response): void {
  const { search, page = '1', limit = '20' } = req.query;
  const offset = (Number(page) - 1) * Number(limit);

  let query = `
    SELECT i.*, u.name AS author_name
    FROM items i
    JOIN users u ON i.author_id = u.id
    WHERE 1=1
  `;
  const params: unknown[] = [];

  if (search) {
    query += ' AND (i.title LIKE ? OR i.description LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  query += ' ORDER BY i.created_at DESC LIMIT ? OFFSET ?';
  params.push(Number(limit), offset);

  const items = db.prepare(query).all(...params);
  const { count } = db.prepare('SELECT COUNT(*) as count FROM items').get() as { count: number };

  res.json({ items, total: count, page: Number(page), limit: Number(limit) });
}

export function getItem(req: Request, res: Response): void {
  const item = db
    .prepare('SELECT i.*, u.name AS author_name FROM items i JOIN users u ON i.author_id = u.id WHERE i.id = ?')
    .get(req.params.id) as Item | undefined;

  if (!item) {
    res.status(404).json({ error: 'Not found' });
    return;
  }
  res.json(item);
}

export function createItem(req: Request, res: Response): void {
  const { title, description } = req.body;
  if (!title || !description) {
    res.status(400).json({ error: 'title and description are required' });
    return;
  }
  const { lastInsertRowid } = db
    .prepare('INSERT INTO items (title, description, author_id) VALUES (?, ?, ?)')
    .run(title, description, req.user!.userId);

  const created = db
    .prepare('SELECT i.*, u.name AS author_name FROM items i JOIN users u ON i.author_id = u.id WHERE i.id = ?')
    .get(lastInsertRowid);
  res.status(201).json(created);
}

export function updateItem(req: Request, res: Response): void {
  const item = db.prepare('SELECT * FROM items WHERE id = ?').get(req.params.id) as Item | undefined;
  if (!item) { res.status(404).json({ error: 'Not found' }); return; }
  if (item.author_id !== req.user!.userId) { res.status(403).json({ error: 'Forbidden' }); return; }

  const { title, description } = req.body;
  db.prepare("UPDATE items SET title=?, description=?, updated_at=datetime('now') WHERE id=?")
    .run(title ?? item.title, description ?? item.description, req.params.id);

  res.json({ message: 'Updated!' });
}

export function deleteItem(req: Request, res: Response): void {
  const item = db.prepare('SELECT * FROM items WHERE id = ?').get(req.params.id) as Item | undefined;
  if (!item) { res.status(404).json({ error: 'Not found' }); return; }
  if (item.author_id !== req.user!.userId) { res.status(403).json({ error: 'Forbidden' }); return; }

  db.prepare('DELETE FROM items WHERE id = ?').run(req.params.id);
  res.status(204).send();
}
