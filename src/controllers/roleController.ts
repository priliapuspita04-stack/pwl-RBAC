import { Request, Response } from 'express';
import { getAllRoles } from '../models/roleModel';

export const listRoles = async (req: Request, res: Response) => {
  const roles = await getAllRoles();
  res.render('layouts/main', {
    title: 'Role Management',
    body: '../roles/list',
    roles,
    userRole: req.user?.role_id
  });
};