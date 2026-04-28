import { Connection, Keypair, LAMPORTS_PER_SOL, SystemProgram, Transaction } from "@solana/web3.js";


async function main() {

    const connection= new Connection("http://127.0.0.1:8899");

    const wallet= Keypair.generate();

   const signature= await connection.requestAirdrop(wallet.publicKey, 2*LAMPORTS_PER_SOL)
   await connection.confirmTransaction(signature)
    
  

    const dataAccount= Keypair.generate();

    const ix= SystemProgram.createAccount({
        fromPubkey:wallet.publicKey,
        newAccountPubkey:dataAccount.publicKey,
        space:8,
        lamports:Number(connection.getMinimumBalanceForRentExemption(8)),
        programId:SystemProgram.programId
    })

    const tx=new Transaction();
    tx.recentBlockhash= (await connection.getLatestBlockhash()).blockhash;
    tx.add(ix);
    tx.sign(wallet);
    await connection.sendTransaction(tx, [wallet,dataAccount])
    console.log(dataAccount.publicKey.toBase58());
    
}

main();