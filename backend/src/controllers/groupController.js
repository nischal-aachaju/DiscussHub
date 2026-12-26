import { AppError } from "../utils/AppError.js";
import * as Group from "../models/groupModel.js";

const cleanCode = (value) => String(value ?? "").trim().toUpperCase();

export async function create(req, res) {
  const name = String(req.body?.name ?? "").trim();
  const description = String(req.body?.description ?? "").trim();
  if (name.length < 3 || name.length > 40) {
    throw new AppError("Group name must be 3 to 40 characters", 400);
  }
  if (description.length > 120) {
    throw new AppError("Description must be 120 characters or less", 400);
  }
  const group = await Group.createGroup(name, description, req.user.id);
  res.status(201).json({ group });
}

export async function join(req, res) {
  const group = await Group.findGroupByCode(cleanCode(req.body?.code));
  if (!group) throw new AppError("No group found with that ID", 404);
  await Group.addMember(group.id, req.user.id);
  res.json({ group });
}

export async function mine(req, res) {
  res.json({ groups: await Group.listUserGroups(req.user.id) });
}

export async function all(req, res) {
  const groups = await Group.listAllGroups();
  res.json({ groups, stats: { totalGroups: groups.length, totalMembers: groups.reduce((sum, group) => sum + group.members, 0) } });
}

// What someone sees from an invite link, before joining
export async function invite(req, res) {
  const group = await Group.findGroupByCode(cleanCode(req.params.code));
  if (!group) throw new AppError("This invite link is not valid", 404);
  const isMember = Boolean(await Group.findMemberGroup(group.code, req.user.id));
  const memberCount = await Group.countMembers(group.id);
  res.json({ group: { ...group, memberCount }, isMember });
}

export async function details(req, res) {
  const group = await Group.findMemberGroup(cleanCode(req.params.code), req.user.id);
  if (!group) throw new AppError("You are not a member of this group", 403);
  res.json({ group, members: await Group.listMembers(group.id) });
}
