> ## Documentation Index
> Fetch the complete documentation index at: https://docs.comfy.org/llms.txt
> Use this file to discover all available pages before exploring further.

# ComfyUI Workflows: Nodes, Links, and Visual Programming

> Learn what a workflow is in ComfyUI: a graph of connected nodes that creates images, video, audio, and 3D. Covers nodes, links, and saving workflows as JSON.

## What is a workflow?

A workflow is a set of steps that tells ComfyUI how to create something.

You can think of a workflow like a recipe:

* The recipe is the workflow.
* Each instruction in the recipe is a node.
* The ingredients include prompts, images, and models.
* The result is the generated image, video, audio, or other output.

For example, a simple image workflow might:

1. Load a model.
2. Read a text prompt.
3. Generate an image.
4. Save the image.

ComfyUI displays these steps as boxes on a canvas.

<img src="https://mintcdn.com/dripart/7m9lukFrTCZs7Mhj/images/simple_workflow.jpg?fit=max&auto=format&n=7m9lukFrTCZs7Mhj&q=85&s=b3f3e488389463fbddef9a9e45c50eac" alt="A simple ComfyUI workflow" width="2400" height="1195" data-path="images/simple_workflow.jpg" />

## Nodes are the steps

A node performs one specific job. Some nodes load files, some change data, and others generate or save the result.

For example:

* A **Load Checkpoint** node loads an AI model.
* A **CLIP Text Encode** node turns your prompt into instructions for the model.
* A **KSampler** node generates an image from the model and those instructions.
* A **Save Image** node saves the result to your computer.

You can combine nodes in different ways to create different workflows. You do not need to write code to use them.

Learn more about nodes in [Nodes](/basic-concepts/nodes).

## Links pass data between nodes

Nodes work together by passing data from one node to another. A link connects an output from one node to an input on another node.

For example, a model loaded by a **Load Checkpoint** node can be passed to a **KSampler** node. Text instructions created by a text-encoding node can also be passed to the sampler.

Only compatible data types can be connected. For example, an image output cannot be connected directly to an input that expects a number.

Learn more about links in [Links](/basic-concepts/links).

## Properties control each step

Nodes contain properties. Properties are the settings that control how a node works.

For example, a sampler node may have properties for:

* The number of steps
* The guidance scale
* The sampling method
* The image size

You can usually set a property directly on the node. Some properties can also receive their values from another node.

Learn more about properties in [Properties](/basic-concepts/properties).

## Running a workflow

When you run a workflow, ComfyUI executes the required nodes and passes data through the links. The workflow continues until it produces its final output.

If a node is missing, has an error, or does not receive the data it needs, ComfyUI cannot complete the workflow. The node is marked so you can find and fix the problem.

## Saving and sharing workflows

You can save a workflow as a JSON file and share it independently of the generated media.

When you save an output with a built-in save node, ComfyUI can also store the workflow inside the output file. You can then drag the file back onto the canvas to recover the workflow.

For details about the embedded data, supported file formats, and programmatic access, see [Workflow Metadata](/development/api-development/workflow-metadata).

## A little background

Technically, a workflow is a node graph. The nodes are the points in the graph, and the links show how data moves between them.

This is also called visual programming because you create a program by arranging and connecting visual blocks instead of writing code.

discover all available pages before exploring further.

# Nodes

> Nodes are ComfyUI's fundamental building blocks: independent Comfy Core or custom modules you connect with links to assemble complex workflows.

In ComfyUI, nodes are the fundamental building blocks for executing tasks. Each node is an independently built module, whether it's a **Comfy Core** node or a **Custom Node**, with its own unique functionality. Nodes connect to each other through links, allowing us to build complex functionality like assembling LEGO blocks.
The combinations of different nodes create the unlimited possibilities of ComfyUI.

<img src="https://mintcdn.com/dripart/7m9lukFrTCZs7Mhj/images/comfy_core/sampling/k_sampler.png?fit=max&auto=format&n=7m9lukFrTCZs7Mhj&q=85&s=5bb2412a6e137d0a0b630b14845944e1" alt="Comfy Core K-Sampler Node" width="974" height="1076" data-path="images/comfy_core/sampling/k_sampler.png" />

For example, in the K-Sampler node, you can see it has multiple inputs and outputs, and also includes multiple parameter settings. These parameters determine the logic of node execution. Behind each node is well-written Python logic, allowing you to achieve corresponding functionality without having to write code yourself.

<Note>
  ComfyUI is under active development, so some details here may be outdated. If you spot something that's changed, feel free to [help us update the docs](https://github.com/Comfy-Org/docs).
</Note>

## Nodes perform operations

In computer science, a ***node*** is a container for information, usually including programmed instructions to perform some task. Nodes almost never exist in isolation, they're almost always connected to other nodes in a networked graph. In ComfyUI, nodes take the visual form of boxes that are connected to each other.

ComfyUI nodes are usually ***function operators***. This means that they operate on some data to perform a function. A function is a process that accepts input data, performs some operation on it, and produces output data. In other words, nodes do some work, contributing to the completion of a task such as generating an image. So ComfyUI nodes almost always have at least one input or output, and usually have multiple inputs and outputs.

## Different Node States

<img src="https://mintcdn.com/dripart/CGWmMjlFmU7msQ5S/images/concepts/node/status.jpg?fit=max&auto=format&n=CGWmMjlFmU7msQ5S&q=85&s=150ab91575a7c9300b7ed20d8026e499" alt="Node States" width="3167" height="900" data-path="images/concepts/node/status.jpg" />

In ComfyUI, nodes have multiple states. Here are some common node states:

1. **Normal State**: The default state
2. **Running State**: The running state, typically displayed when a node is executing after you start running the workflow
3. **Error State**: Node error, typically displayed after running the workflow if there's a problem with the node's input, indicated by red marking of the erroneous input node. You need to fix the problematic input to ensure the workflow runs correctly
4. **Missing State**: This state usually appears after importing workflows, with two possibilities:
   * Comfy Core native node missing: This usually happens because ComfyUI has been updated, but you're using an older version of ComfyUI. You need to update ComfyUI to resolve this issue
   * Custom node missing: The workflow uses custom nodes developed by third-party authors, but your local ComfyUI version doesn't have these custom nodes installed. You can use [ComfyUI Manager](/manager/overview) to find and install them, or follow [How to install custom nodes](/installation/install_custom_node) for other methods

## Connections Between Nodes

In ComfyUI, nodes are connected through [links](/basic-concepts/links), allowing data of the same type to flow between different processing units to achieve the final result.

<img src="https://mintcdn.com/dripart/CGWmMjlFmU7msQ5S/images/concepts/node/inpaint.jpg?fit=max&auto=format&n=CGWmMjlFmU7msQ5S&q=85&s=40a62b27aa2f44cb97eae917c8c1f8da" alt="ComfyUI Node Links" width="2000" height="1108" data-path="images/concepts/node/inpaint.jpg" />

Each node receives some input, processes it through its module, and converts it to corresponding output. Connections between different nodes must conform to the data type requirements. In ComfyUI, we use different colors to distinguish node data types. Below are some basic data types:

<img src="https://mintcdn.com/dripart/CGWmMjlFmU7msQ5S/images/concepts/node/data_type.jpg?fit=max&auto=format&n=CGWmMjlFmU7msQ5S&q=85&s=a2f5203bde87f24afff17ef3cf0bcaa5" alt="ComfyUI Node Data Types" width="685" height="356" data-path="images/concepts/node/data_type.jpg" />

| Data type                 | Color        |
| ------------------------- | ------------ |
| diffusion model           | lavender     |
| CLIP model                | yellow       |
| VAE model                 | rose         |
| conditioning              | orange       |
| latent image              | pink         |
| pixel image               | blue         |
| mask                      | green        |
| number (integer or float) | light green  |
| mesh                      | bright green |

As ComfyUI evolves, we may expand to more data types to meet the needs of more scenarios.

### Connecting and Disconnecting Nodes

<img src="https://mintcdn.com/dripart/CGWmMjlFmU7msQ5S/images/concepts/node/link_nodes.gif?s=06359a20664f48e43763696313a063f9" alt="ComfyUI Node Connecting" width="820" height="724" data-path="images/concepts/node/link_nodes.gif" />

**Connecting**: Drag from the output point of one node to the input of the same color on another node to connect them
**Disconnecting**: Click on the input endpoint and drag the mouse left button to disconnect, or cancel the connection through the midpoint menu of the link

## Node Appearance

<img src="https://mintcdn.com/dripart/EgZuQyCGLVUEw53Z/images/index/node.jpg?fit=max&auto=format&n=EgZuQyCGLVUEw53Z&q=85&s=e7ed881cf2c91cc9c48892dd491cae7b" alt="Node Appearance" width="950" height="560" data-path="images/index/node.jpg" />

We provide various style settings for you to customize the appearance of nodes:

* Modify styles
* Double-click the node title to modify the node name
* Resize the node by dragging any corner

<video controls className="w-full aspect-video" src="https://mintcdn.com/dripart/CGWmMjlFmU7msQ5S/images/concepts/node/node_appearance.mp4?fit=max&auto=format&n=CGWmMjlFmU7msQ5S&q=85&s=2fb1ff4aac3396cb3e4ecbebd8db7b14" data-path="images/concepts/node/node_appearance.mp4" />

### Node Badges

<img src="https://mintcdn.com/dripart/CGWmMjlFmU7msQ5S/images/concepts/node/badge.jpg?fit=max&auto=format&n=CGWmMjlFmU7msQ5S&q=85&s=1e22b62c50745c547e2b99c5f13df990" alt="Node Badges" width="1207" height="606" data-path="images/concepts/node/badge.jpg" />

We provide multiple node badge display features, such as:

* Node ID
* Node source

Currently, **Comfy Core nodes** use a fox icon for display, while custom nodes use their names. This way you can quickly understand which node package a node comes from.

You can set the corresponding display in the menu:

<img src="https://mintcdn.com/dripart/CGWmMjlFmU7msQ5S/images/concepts/node/badge_setting.jpg?fit=max&auto=format&n=CGWmMjlFmU7msQ5S&q=85&s=f63c9698836a1debc6a1bed84d77fdf2" alt="Badge Settings" width="1500" height="561" data-path="images/concepts/node/badge_setting.jpg" />

## Node Context Menus

Node context menus are mainly divided into two types:

* Context menu for the node itself
* Context menu for inputs/outputs

### Node Context Menu

By right-clicking on a node, you can expand the corresponding node context menu:

<img src="https://mintcdn.com/dripart/CGWmMjlFmU7msQ5S/images/concepts/node/context_menus_1.jpg?fit=max&auto=format&n=CGWmMjlFmU7msQ5S&q=85&s=d7d99664537a4f2b09aaf0acc228da4f" alt="Node Context Menu" width="2100" height="1832" data-path="images/concepts/node/context_menus_1.jpg" />

In the node's right-click context menu, you can:

* Adjust the node's color style
* Modify the title
* Clone, copy, or delete the node
* Set the node's mode

In this menu, besides appearance-related settings, the following menu operations are important:

* **Mode**: Set the node's mode: Always, Never, Bypass

#### Mode

For modes, you may notice that we currently provide: Always, Never, On Event, On Trigger - four modes, but actually only **Always** and **Never** are effective. **On Event** and **On Trigger** are currently ineffective as we haven't fully implemented this feature. Additionally, you can understand **Bypass** as a mode. Below is an explanation of the available modes:

* **Always**: The default node mode. The node will execute whenever it runs for the first time or when any of its inputs change since the last execution
* **Never**: The node will never execute under any circumstances, as if it's been deleted. Subsequent nodes cannot read or receive any data from it
* **Bypass**: The node will never execute under any circumstances, but subsequent nodes can still try to obtain data that hasn't been processed by this node

Below is a comparison of the `Never` and `Bypass` modes:

<img src="https://mintcdn.com/dripart/-uf1LbfqYw9IrpmN/images/concepts/node/never_vs_bypass.jpg?fit=max&auto=format&n=-uf1LbfqYw9IrpmN&q=85&s=9adb00fa408eb3f09805030cd7a731c2" alt="Never vs Bypass Mode" width="2887" height="1016" data-path="images/concepts/node/never_vs_bypass.jpg" />

In this comparison example, you can see that both workflows apply two LoRA models simultaneously, with the difference being that one `Load LoRA` node is set to `Never` mode while the other is set to `Bypass` mode.

* The node set to `Never` mode causes subsequent nodes to show errors because they don't receive any input data
* The node set to `Bypass` mode still allows subsequent nodes to receive unprocessed data, so they load the output data from the first `Load LoRA` node, allowing the subsequent workflow to continue running normally

### Input/Output Context Menu

This context menu is mainly related to the data type of the corresponding input/output:

<img src="https://mintcdn.com/dripart/CGWmMjlFmU7msQ5S/images/concepts/node/context_menus_2.jpg?fit=max&auto=format&n=CGWmMjlFmU7msQ5S&q=85&s=2daf16654cdd151a6b9ace6ef9d9e530" alt="Node Input/Output Context Menu" width="1774" height="910" data-path="images/concepts/node/context_menus_2.jpg" />

When dragging the input/output of a node, if a connection appears but you haven't connected to another node's input or output, releasing the mouse will pop up a context menu for the input/output, used to quickly add related types of nodes.
You can adjust the number of node suggestions in the settings:

<img src="https://mintcdn.com/dripart/CGWmMjlFmU7msQ5S/images/concepts/node/node_suggestions.jpg?fit=max&auto=format&n=CGWmMjlFmU7msQ5S&q=85&s=7a063583df5825a8cc24dc13a1723761" alt="Node Suggestion Count" width="1000" height="314" data-path="images/concepts/node/node_suggestions.jpg" />

## Node Selection Toolbox

<video controls className="w-full aspect-video" src="https://mintcdn.com/dripart/CGWmMjlFmU7msQ5S/images/concepts/node/selection_toolbox.mp4?fit=max&auto=format&n=CGWmMjlFmU7msQ5S&q=85&s=f2a55de5682187a2e9e012120b968c95" data-path="images/concepts/node/selection_toolbox.mp4" />

The **Node Selection Toolbox** is a floating tool that provides quick operations for nodes. When you select a node, it hovers above the selected node. Through this toolbox, you can:

* Change the node's color
* Quickly set the node to Bypass mode (not execute during runtime)
* Lock the node
* Delete the node

Of course, these functions can also be found in the right-click menu of the corresponding node. The node selection toolbox just provides a shortcut operation. If you want to disable this feature, you can turn it off in the settings.

<img src="https://mintcdn.com/dripart/CGWmMjlFmU7msQ5S/images/concepts/node/setting_selection_toolbox.jpg?fit=max&auto=format&n=CGWmMjlFmU7msQ5S&q=85&s=60747b0e83640a2f7a4f1bc66e63a89c" alt="Disable Node Selection Toolbox" width="1067" height="324" data-path="images/concepts/node/setting_selection_toolbox.jpg" />

## Subgraphs

You can collapse a selection of nodes into one reusable subgraph node to tidy complex graphs and reuse the same structure across workflows.

<Card title="Subgraph" icon="share-nodes" href="/interface/features/subgraph">
  Learn how to create, edit, nest, and publish subgraph blueprints to the node library.
</Card>

## Custom Nodes

ComfyUI includes many **Comfy Core** nodes in the base installation. The community also maintains a large catalog of [**custom nodes**](https://registry.comfy.org) for specialized workflows.

For a full summary of how to install custom nodes—**ComfyUI Manager**, Git clone, ZIP download, dependencies, and safety tips—see [How to install custom nodes](/installation/install_custom_node).

### ComfyUI Manager

Use **ComfyUI Manager** for everyday custom node work: search and install from the registry, update or disable packages, detect missing nodes from imported workflows, and manage models and snapshots alongside extensions. Desktop builds ship with it enabled; portable and manual installs may need to turn it on first.

<Card title="ComfyUI Manager" icon="puzzle-piece" href="/manager/overview">
  Overview, enabling the Manager, and node installation workflows
</Card>
