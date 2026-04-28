import { Keypair, LAMPORTS_PER_SOL, PublicKey, Transaction, TransactionInstruction } from "@solana/web3.js";
import{expect, test} from "bun:test"
import { LiteSVM } from "litesvm"
import {Buffer} from "buffer"

test("initialize pda account", async ()=>{
    const svm=new LiteSVM();

    const programId=  PublicKey.unique();
    const user_wallet= Keypair.generate();
    svm.airdrop(user_wallet.publicKey, BigInt(2*LAMPORTS_PER_SOL))
    //expect(svm.getBalance(user_wallet.publicKey)).toBe(BigInt(2*LAMPORTS_PER_SOL));

    svm.addProgramFromFile(programId,"./signed-pda.so")

   const [pda, bump_seed]= PublicKey.findProgramAddressSync([Buffer.from("user"), user_wallet.publicKey.toBuffer()],programId)

   const ix= new TransactionInstruction({
    keys:[{
        pubkey:user_wallet.publicKey,
        isSigner:true,
        isWritable:true
    },
    {
        pubkey:pda,
        isSigner:false,
        isWritable:true
    },
    {
       pubkey:programId,
       isSigner:false,
       isWritable:false 
    }],
    programId:programId,
    data:Buffer.from("")
   })

   const tx=new Transaction();
   tx.recentBlockhash=svm.latestBlockhash();
   tx.add(ix);
   tx.sign(user_wallet);
   svm.sendTransaction(tx);

   const balance=svm.getBalance(user_wallet.publicKey);
   console.log(balance);
   console.log(pda.toBase58());

    

})