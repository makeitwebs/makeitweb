import { connectToDB } from './mongodb';

export async function saveContactForm(doc: any) {
  const client = await connectToDB();
  const db = client.db();
  const collection = db.collection('contacts');
  const result = await collection.insertOne({ ...doc, createdAt: new Date() });
  return result;
}

export async function saveQuoteForm(doc: any) {
  const client = await connectToDB();
  const db = client.db();
  const collection = db.collection('quotes');
  const result = await collection.insertOne({ ...doc, createdAt: new Date() });
  return result;
}