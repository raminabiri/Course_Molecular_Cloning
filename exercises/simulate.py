"""Reconstruct the synthetic, nonfunctional sequence maps used in the workshop."""
from pathlib import Path

directory = Path(__file__).resolve().parent
fasta = (directory / "parts.fasta").read_text()
parts = {}
for record in fasta.split(">")[1:]:
    name, *lines = record.splitlines()
    parts[name] = "".join(lines)

left, insert, right = (parts[name] for name in ("left", "insert", "right"))

# Gibson model: the left and right fragments each carry one copy of the
# matching boundary sequence. Output contains each shared region once.
width = 18
left_fragment = parts["gibson_left"]
right_fragment = parts["gibson_right"]
if left_fragment[-width:] != insert[:width] or insert[-width:] != right_fragment[:width]:
    raise ValueError("Gibson model: incompatible overlap")
gibson = left_fragment + insert[width:] + right_fragment[width:]

# Golden Gate model: pre-labelled edges define the path through the parts.
# These are teaching labels, with no recognition or cleavage sites modelled.
edge_order = ("GCTA", "TACG")
golden_gate = left + edge_order[0] + insert + edge_order[1] + right

# Gateway model: track the symbolic states of each boundary. Carry the
# unchanged teaching insert from donor stage to the predicted destination.
entry_state = ("attL1", insert, "attL2")
destination_labels = {"attL1": "tag_left", "attL2": "tag_right"}
gateway = (
    left
    + parts[destination_labels[entry_state[0]]]
    + entry_state[1]
    + parts[destination_labels[entry_state[2]]]
    + right
)

for name, predicted in (("gibson", gibson), ("golden_gate", golden_gate), ("gateway", gateway)):
    genbank = (directory / f"{name}.gb").read_text()
    origin = genbank.split("ORIGIN\n", 1)[1].split("//", 1)[0]
    reference = "".join(base for base in origin.upper() if base in "ACGT")
    if predicted != reference:
        raise ValueError(f"{name}: predicted sequence differs from the reference map")
    print(f">{name}_model")
    for start in range(0, len(predicted), 60):
        print(predicted[start:start + 60])
