import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import firebaseConfig from './firebaseConfig.js'

// null when Firebase hasn't been set up yet
export const db = firebaseConfig.apiKey ? getFirestore(initializeApp(firebaseConfig)) : null

// All shared data lives in this Firestore collection, one document per key.
export const COLLECTION = 'travel-itinerary'
