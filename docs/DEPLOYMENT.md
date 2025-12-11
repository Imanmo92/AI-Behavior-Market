Deployment Instructions for Reviewers
1. Start a Linera Local Test Network
linera net up


Leave it running.

2. Initialize Wallet (if needed)
linera wallet init --genesis genesis.json


Or, if the reviewer already has a wallet:

linera wallet show

3. Publish the Smart Contract Module
linera publish-module \
   contract/ai_contract.wasm \
   contract/ai_contract.wasm


(Using the contract WASM for both parameters is valid for this proof-of-concept.)

4. Instantiate the Application
linera create-application <MODULE_ID>


This will generate an application ID and attach it to the default chain.

5. Query the Application
linera query-application <APP_ID> ""


Expected output: placeholder behavior state.

Notes

The service module is optional and intentionally minimal for this version.

The contract WASM is stable and fully deployable.
