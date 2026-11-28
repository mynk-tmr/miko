import { styleText } from "node:util";
import { cert, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { tsEnv } from "./typed-env";

const serviceAccount = JSON.parse(tsEnv.FIREBASE_SERVICE_ACCOUNT);

initializeApp({
    credential: cert(serviceAccount),
});

export const firebaseAuth = getAuth();
export const db = getFirestore();

console.log(styleText("yellow", "OK : Firebase Initialised"));
