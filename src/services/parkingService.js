import { API_URL } from '../utils/constants';

const LOCAL_SPACES_KEY = 'parkaror_rental_spaces';

function getLocalRentalSpaces() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_SPACES_KEY) || '[]');
  } catch {
    return [];
  }
}

export async function addRentalSpace(space) {
  const response = await fetch(`${API_URL}/parking/list`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      owner_id: space.ownerId,
      owner_name: space.ownerName || 'Owner',
      owner_phone: space.ownerPhone || 'unknown',
      upi_id: space.upiId || '',
      name: space.name,
      description: space.description,
      address: space.address,
      latitude: parseFloat(space.latitude),
      longitude: parseFloat(space.longitude),
      total_slots: parseInt(space.totalCapacity, 10),
      min_duration: parseInt(space.minDuration, 10) || 1,
      max_duration: parseInt(space.maxDuration, 10) || 24,
      price_per_hour: parseFloat(space.pricePerHour),
      availability_status: space.availability || 'available',
      amenities: space.amenities || [],
      features: space.features || [],
      images: space.images || [],
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.details || 'Failed to add rental space');
  }

  const result = await response.json();
  return result.parkingId;
}

export async function getAllRentalSpaces() {
  try {
    const response = await fetch(`${API_URL}/parking/all`);
    if (!response.ok) throw new Error('Failed to fetch rental spaces');
    return await response.json();
  } catch (error) {
    console.error('Error getting rental spaces:', error);
    return getLocalRentalSpaces();
  }
}

export async function getRentalSpacesByOwnerId(ownerId) {
  try {
    const response = await fetch(`${API_URL}/dashboard/${ownerId}`);
    if (!response.ok) throw new Error('Failed to fetch rental spaces');
    const data = await response.json();
    return data.parkings || [];
  } catch (error) {
    console.error('Error getting rental spaces:', error);
    return getLocalRentalSpaces().filter((s) => s.ownerId === ownerId);
  }
}
