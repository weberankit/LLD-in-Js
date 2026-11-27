https://chatgpt.com/share/6b0854e9-e0e4-83e8-9a49-646b64df3354
Sequence Diagrams --- Notes
1. What is a Sequence Diagram?
A Sequence Diagram is a UML behavioral diagram that shows how
objects or components interact with one another over time.

It focuses on: - Which objects participate in an interaction - Which
messages they send to each other - The order in which those messages
happen - When an object is created or destroyed - How the flow changes
based on conditions or repetition
Class Diagram vs. Sequence Diagram
  Class Diagram                       Sequence Diagram
  Shows the static structure of a     Shows the dynamic behavior of a
system                              system

  Classes, attributes, methods,       Objects, messages, and interaction
relationships                       order
Answers: What exists?           Answers: How do objects
interact?
2. Main Components
2.1 Object
An object is a participant in the interaction. It is usually shown as a
rectangle at the top of the diagram.
```mermaid
sequenceDiagram
    participant User
    participant ATM
```
Only include the objects involved in the particular scenario. A sequence
diagram is not meant to show every class in the application.
2.2 Lifeline
A lifeline is the dashed vertical line below an object. It
represents the object's existence during the interaction.
```mermaid
sequenceDiagram
    participant User
    participant ATM
    User->>ATM: Request
    ATM-->>User: Response
```
Read the diagram from top to bottom---time moves downward.
2.3 Activation Bar
An activation bar (execution specification) is the narrow rectangle
drawn on a lifeline. It indicates the period during which the
participant is executing an operation.
- Lifeline: represents the participant's existence in the interaction.
- Activation: represents a period of execution/work.
3. Messages
A message represents communication between participants---such as
calling a method, sending a request, or returning a result.
3.1 Synchronous Message
A synchronous message means the sender waits for the called operation to
finish before continuing.
```mermaid
sequenceDiagram
    participant A
    participant B
    A->>B: call()
    B-->>A: return result
    Note over A: Continues after the response
```
Commonly represented with a solid line and a filled arrowhead. A return
message is often drawn with a dashed line.
3.2 Asynchronous Message
An asynchronous message means the sender does not wait for the receiver
to finish. It can continue its own work.
```mermaid
sequenceDiagram
    participant Sender
    participant Receiver
    Sender-)Receiver: Send event/task
    Note over Sender: Continues without waiting
```
Commonly represented with a solid line and an open arrowhead.
Synchronous vs. Asynchronous
  Synchronous                         Asynchronous
  Sender waits for                    Sender does not wait for completion
completion/response                 

  Flow is blocked at that call until  Sender can continue its work
it completes                        
Often used for request-response     Often used for events, queues,
operations                          background jobs
4. Object Creation
A create message represents creating a new object during the
interaction. The new object's lifeline starts at the point where it is
created---not at the top of the diagram.
```mermaid
sequenceDiagram
    participant Client
    participant Factory
    Client->>Factory: createTransaction()
    create participant Transaction
    Factory->>Transaction: initialize()
```
5. Object Destruction
A destroy message represents the termination of an object. The
object's lifeline ends with an X.
```mermaid
sequenceDiagram
    participant Client
    participant Transaction
    Client->>Transaction: process()
    Transaction-->>Client: result
    destroy Transaction
    Client->>Client: Continue
```
After destruction, that object's lifeline does not continue.
6. Example --- ATM Cash Withdrawal
This example shows a simplified interaction when a user withdraws cash.
Participants
- User
- ATM
- Transaction
- Account
- CashDispenser
Flow
1. User requests a withdrawal from the ATM.
2. ATM creates a Transaction object.
3. Transaction checks the account balance.
4. Account returns whether sufficient balance is available.
5. Transaction returns the result to the ATM and ends.
6. ATM asks the cash dispenser to dispense cash.
7. The dispenser completes the operation.
8. ATM provides the cash to the user.
```mermaid
sequenceDiagram
    actor User
    participant ATM
    participant Transaction
    participant Account
    participant CashDispenser

    User->>ATM: withdraw(amount, account)
    ATM->>Transaction: create transaction
    create participant Transaction
    ATM->>Transaction: process withdrawal
    Transaction->>Account: hasSufficientBalance(amount)
    Account-->>Transaction: true
    Transaction-->>ATM: withdrawal approved
    destroy Transaction
    ATM->>CashDispenser: dispense(amount)
    CashDispenser-->>ATM: dispensing complete
    ATM-->>User: provide cash
```
This is a simplified teaching example. A real ATM flow may include
authentication, validations, transaction recording, error handling,
and other steps.

7. Use-Case Specific Diagrams
Avoid creating one huge sequence diagram that tries to explain the
entire application.

Instead, create a separate diagram for each use case or scenario. For
example, an ATM may have separate sequence diagrams for:
- Cash withdrawal
- Balance inquiry
- PIN verification
- Cash deposit
- PIN change
This makes each diagram easier to read, understand, and maintain.
8. Combined Fragments
Combined fragments describe conditions, optional behavior, or repeated
interactions. They are drawn as frames around a section of the sequence
diagram.
8.1 alt --- Alternative Paths (if/else)
Use alt when there are multiple mutually exclusive paths depending on
a condition.

Example: balance is sufficient vs. insufficient.
```mermaid
sequenceDiagram
    participant ATM
    participant Account

    ATM->>Account: checkBalance()
    Account-->>ATM: balance

    alt Sufficient balance
        ATM->>Account: debit(amount)
        ATM-->>ATM: Approve withdrawal
    else Insufficient balance
        ATM-->>ATM: Reject withdrawal
    end
```
8.2 opt --- Optional Path (if)
Use opt when an interaction may happen, but there is no required
alternative branch.

Example: the user chooses to print a receipt.
```mermaid
sequenceDiagram
    participant ATM
    participant Printer

    opt User requests receipt
        ATM->>Printer: printReceipt()
        Printer-->>ATM: receipt printed
    end
```
8.3 loop --- Repetition (for/while)
Use loop when a set of messages repeats while a condition is true or
for a defined number of times.

Example: the user can retry entering an OTP.
```mermaid
sequenceDiagram
    participant User
    participant System

    loop Until valid OTP or retry limit reached
        User->>System: submit OTP
        System-->>User: validation result
    end
```
Quick Comparison
  Fragment   Meaning                                       Programming analogy
  alt      Choose one branch among alternatives          if / else
opt      Execute a branch only if a condition is met   if
loop     Repeat interaction                            for / while
9. How to Read a Sequence Diagram
Use this order:
1. Identify participants at the top.
2. Follow each lifeline vertically.
3. Read messages from top to bottom to understand chronological
   order.
4. For each arrow, identify the sender and receiver.
5. Check whether the message is synchronous or asynchronous.
6. Look for return messages and what they communicate.
7. Notice when objects are created or destroyed.
8. Check alt, opt, and loop frames for branching, optional
   actions, or repetition.
10. Quick Revision
  Term                                Remember
  Object/Participant                  An entity involved in the
interaction

  Lifeline                            Dashed vertical line showing the
participant's existence

  Activation bar                      Period during which a participant
is executing an operation

  Synchronous message                 Sender waits for the
operation/response

  Asynchronous message                Sender can continue without waiting

  Return message                      Response/result sent back; often
dashed

  Create message                      Creates an object; its lifeline
starts there

  Destroy message                     Ends an object's lifeline, shown
with X

  alt                               Alternative conditional branches

  opt                               Optional interaction
loop                              Repeated interaction
11. Final Mental Model
Class Diagram = Structure
What classes, data, methods, and relationships exist?

Sequence Diagram = Interaction over time
Which objects communicate, what messages they exchange, and in what
order?

When reading or designing one, imagine tracing a real request through
the system---from the first participant, through the messages and
responses, until the scenario completes.