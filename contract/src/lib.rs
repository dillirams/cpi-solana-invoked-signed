use borsh::BorshDeserialize;
use solana_program::{
    account_info::{AccountInfo, next_account_info}, 
    entrypoint::{ ProgramResult}, 
    native_token::LAMPORTS_PER_SOL, 
    program::invoke_signed, program_error::ProgramError, 
    pubkey::{self, Pubkey}, system_instruction,
    entrypoint
    
    
    
};

entrypoint!(process_instruction);


pub fn process_instruction(
    program_id:&Pubkey,
    accounts:&[AccountInfo],
    instruction_data:&[u8]
)->ProgramResult{
    let mut iter=accounts.iter();
    let pda=next_account_info(&mut iter)?;
    let user_acc=next_account_info(&mut iter)?;
    let system_program=next_account_info(&mut iter)?;

    let user_pub_key=user_acc.key;
    let seeds=&[b"user",user_pub_key.as_ref()];
    let (expected_pda, bump_seed)=Pubkey::find_program_address(seeds, program_id);

     let signer_seeds: &[&[&[u8]]] = &[&[b"user", user_pub_key.as_ref(), &[bump_seed]]];
  

    let ix= system_instruction::create_account(
        user_acc.key, 
        pda.key, 
        LAMPORTS_PER_SOL, 
        8, 
        system_program.key
    );

    invoke_signed(&ix, &[
        pda.clone(),
        user_acc.clone(),
        system_program.clone()
    ], 
    signer_seeds);
    Ok(())
}
