# How to scope simulation for a deployment cell

Companion to pages 15–17 of the [visual field guide](visuals/field-guide.pdf). Start discovery with the last cycle that failed. Ask who reviewed it, which evidence they had and what the decision cost.

## A documented industrial workflow

TMS builds car-body production lines. To plan changes to an installed line, it imports laser-scan point clouds into Process Simulate, models equipment motion, develops robot programs offline and connects the virtual equipment to the actual production controller. This lets engineers exercise signal timing and correct programs before final commissioning. Customers review the results during design. Some automakers put simulation with Process Simulate in the contract. Siemens reports 70% less final commissioning time spent **on site by TMS staff** in its results summary. Historical supplier-reported case, publication date unverified, medium confidence in the magnitude. [Siemens and TMS case study](https://resources.sw.siemens.com/en-GB/case-study-tms-tecnomatix/)

## Four possible first engagements

All four rows are proposed pilot designs. Negotiate acceptance limits and reserve physical trials with the station owner before tuning the model.

| Cell and owner | Failure to reproduce | Minimum useful simulation | Physical evidence |
|---|---|---|---|
| Robot-joint assembly · manufacturing engineer | Gearbox jams during insertion | Tool path, tolerance offsets and contact model calibrated to press traces | Held-out part and fixture offset. Compare seating depth and force versus travel, then inspect for damage. |
| AMR-to-conveyor dock · controls engineer | Load released before the conveyor is ready | Dock pose, transfer state machine and delayed ready signal | Compare controller timestamps against observed load motion in a controlled test. Count early transfers and retries. |
| Mixed-carton palletizer · packaging engineer | New carton is missed or slips | Rendered views for a detection failure, calibrated grip model for a slip | Test the reserved carton mix. Count drops and regrips, inspect cartons and time accepted pallets. |
| Car-body welding cell · robot programmer | Updated fixture obstructs the welding gun | Robot and tool kinematics, clamp sequence and collision geometry | Prove out the path, measure clearance and cycle time, then verify weld quality on parts. |

ABB’s Shanghai robot factory is a documented example of AMRs serving modular production cells that make robots. The gearbox scenario is an illustrative design. Ferrero’s high-bay warehouse is a separate historical example of simulating material flow and automation controls. [ABB factory opening, 2022](https://new.abb.com/news/detail/97670/abb-opens-state-of-the-art-robotics-mega-factory-in-shanghai) · [Siemens and Ferrero case study, date unverified](https://resources.sw.siemens.com/en-US/case-study-ferrero/)

## Choosing an approach

| Decision | Suggested method | Input to request |
|---|---|---|
| Size a buffer or avoid a queue | Discrete-event simulation | Arrival and service-time distributions, routing and buffer capacity |
| Qualify a changed robot path | Kinematics and offline programming | Robot and tool models, joint limits, fixture measurements and program revision |
| Diagnose a handshake or recovery failure | Controller-in-the-loop test. Connect the physical controller if hardware timing matters. | Signal definitions, timestamps and recorded failure sequence |
| Understand a grip or insertion failure | Calibrated contact dynamics | Paired physical force or slip traces, dimensions and tolerance range |
| Check sensitivity to pose or lighting | Rendered or generated image variants | Camera calibration, failed examples and reserved real images or trials |

Method references cover discrete-event material flow, industrial offline programming and controls, frictional contact and synthetic sensor data. [Siemens and Ferrero](https://resources.sw.siemens.com/en-US/case-study-ferrero/) · [Siemens and TMS](https://resources.sw.siemens.com/en-GB/case-study-tms-tecnomatix/) · [MuJoCo contact model](https://mujoco.readthedocs.io/en/stable/computation/index.html) · [NVIDIA Isaac Sim](https://developer.nvidia.com/isaac/sim)

**GTM recommendation.** Offer one reproducible failure, one baseline and one buyer-owned physical check. For gearbox insertion, agree the seating and force limits, fit the model on a measured trace, then predict pass or jam on reserved offsets. Show which simulated passes failed on hardware. Ask the release owner whether that evidence would change their next commissioning decision.
