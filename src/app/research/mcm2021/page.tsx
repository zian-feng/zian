import Image from "next/image";
import Formula from "@/components/research/Formula";
import ResearchPaper from "@/components/research/ResearchPaper";
import styles from "@/components/research/paper.module.css";
import { mcm2021 } from "@/content/research";

export const metadata = { title: mcm2021.title };

const sections = [
  ["abstract", "Abstract"],
  ["summary", "Research Overview"],
  ["sec-1", "1 Introduction"],
  ["sec-3", "2 Statement of Problem"],
  ["sec-3-1", "2.1 Assumptions"],
  ["sec-3-2", "2.2 Outline of Our Approach"],
  ["sec-4", "3 Constructing Optimal Pathway"],
  ["sec-4-1", "3.1 Coverage Path Planning (CPP) of Drones"],
  ["sec-4-2", "3.2 One-To-One Decentralized CPP Technique"],
  ["sec-5", "4 Basic Model"],
  ["sec-5-1", "4.1 Modeling SSA Drone Flight"],
  ["sec-5-2", "4.2 Modeling Repeater Drone Flight"],
  ["sec-6", "5 Modifying OTO Decentralized Technique"],
  ["sec-6-1", "5.1 Optimal Transmission Distribution"],
  ["sec-6-2", "5.2 Repeater Drone Lasso Distribution"],
  ["sec-7", "6 Applying our Model to Victoria, Australia"],
  ["sec-7-1", "6.1 Simulations"],
  ["sec-8", "7 Weaknesses and Proposed Improvements"],
  ["sec-8-1", "7.1 Seasonal Optimization"],
  ["sec-8-2", "7.2 Optimal Communication Range"],
  ["sec-8-3", "7.3 Area Partitioning For SSA Drones"],
  ["sec-9", "8 Effects of Extreme Fire Events"],
  ["sec-9-1", "8.1 Change in Cost"],
  ["sec-9-2", "8.2 Change in Model"],
  ["sec-11", "9 Conclusion"],
  ["sec-12", "10 Appendix"],
  ["sec-12-1", "10.1 Fire Danger Index"],
  ["sec-12-2", "10.2 Definition of Terms"],
  ["references", "References"],
] as const;

export default function McmPaper() {
  return (
    <ResearchPaper
      paper={mcm2021}
      author="Dao Feng, Hala Hassan, Yutong Chen"
      details={
        <>
          Faculty Advisor Huaiping Zhu
          <br />
          <time dateTime={mcm2021.submittedOn}>February 9, 2021</time>
        </>
      }
      sections={sections}
    >
      <section aria-labelledby="abstract">
        <h2 id="abstract" tabIndex={-1}>{sections[0][1]}</h2>
        <p>Optimizing drone usage in real-life wildfire scenarios for detection and communication purposes require coverage path planning when expenditure is taken into account. This study seeks to maximize surveillance and transceiver capabilities while minimizing expenditure by exploring efficient patterns for drone arrangement on a given area for establishing ranged communication link and adapting a modified version of the OTO Transmission Distribution Algorithm to optimize how each individual drone establishes itself in the broader network of drones.</p>
      </section>

      <section aria-labelledby="summary">
        <h2 id="summary" tabIndex={-1}>{sections[1][1]}</h2>
        <p>In our paper, we seek to resolve issues surrounding the mitigation of persisting wildfires in susceptible areas like Australia. We devise a optimization model for the utilization of drones in the process of firefighting to aid human efforts. The model we propose is based upon the Coverage Path Planning methods and the OTO Decentralization algorithm to achieve optimal pathways for aerial fire detection. We also use Optimal Transmission Distributions to simulate position reconfigurations of individual drones relative to the network of drones. Furthermore, we modify the aforementioned methods to establish the optimal position configuration (Lasso Configuration) around the area of the wildfire, with respect to the EOC and the grounded personnel. The model is inclusive of many parameters and metrics attainable for most locations on earth, such as environmental conditions, the FFDI Index, etc., along with with economic feasibility, making it adaptable to scenarios in the real world, given the resources are sufficient. We believe that with the exponential advancements in AI and UAV technology, the capabilities of our method can only be improved upon in the future.</p>
      </section>

      <section aria-labelledby="sec-1">
        <h2 id="sec-1" tabIndex={-1}>{sections[2][1]}</h2>
        <p>The 2019 Australian wildfires are considered to be the worst wildlife disasters in modern history. The record-breaking temperatures and months of severe drought have caused a series of massive bushfires across Australia. New South Wales and Victoria have been worst affected by the wildfire. There are more than five million hectares is being affected in New south Wales, destroying more than 2,000 houses and forcing thousands to seek shelter elsewhere. <a href="#ref-6">[6]</a> Although wildfires occur naturally in nature, the severity of the situation in Australia is unparalleled. <a href="#ref-4">[4]</a> This is a pressing issue that needs to be resolved as it is concerning to many people and detrimental to the environment.</p>
        <p>A wildfire is an unplanned fire occurring naturally in regions such as a forest and grassland. Due to climate change and other environmental factors, the manifestation of extremely dry conditions, such as drought and strong winds, are increasing the occurrence of wildfires in regions across the world. Natural disaster of such scale can have consequential effects on the basic living needs of many people, such as shortages in essential services like electricity and gas, the deterioration of air quality and water supply, and not to mention loss of property, agriculture, and human lives. We must recognize that in order to avoid such disasters, preventative measures must be taken by the means of detecting the wildfires at an early stage in order to mitigate the damage.</p>
        <p>There are two common practices that firefighters used to find the wildfire location. The first practice is to use drones for surveillance and situational awareness (SSA) so that we can ensure the crew members have a clear information before they reach the fire site. The second is to use Repeater drone so transceivers using radio wave communication can relay the location information until the crew is able to reach the wildfire’s location.</p>
        <p>In this paper, we first provide a model that determine the optimal mixture in numbers of of SSA drones and Radio Repeater drones should working together so that we reach a balance in capability and safety with consideration to economical feasibility. We incorporate frequency, lifetime, and area coverage as parameters for the SSA drone, and fire event size and wind parameters are used for the radio Repeater drones. Secondly, we project the model to see how it can adapt to the changing likelihood of extreme fire events over the next decade and the potential increase in equipment cost. Thirdly, we provide another model that optimizes the locations of radio-Repeater drones based on the changing fire size and the altitude of fire location.</p>
      </section>

      <section aria-labelledby="sec-3">
        <h2 id="sec-3" tabIndex={-1}>{sections[3][1]}</h2>
        <p>Our effort here is aimed to aid the search of the wildfire by providing a concrete method to surveying an area of interest (AOI ) so that we can detect the occurrence of a wildfire in an optimal time to optimize response time. This model focuses on detection of wildfire in a large region with an undefined shape. Once a wildfire region is detected and identified using a modified Decentralized Coverage Path Planning Method, the communication pathway is optimized by utilizing the transceiver capabilities of Repeater drones in this affected region. Additionally, factors such as: fire size, rate of growth and containment, frequency of wildfire events, susceptibility to wildfires, and topography play a role in the drone flight behavior. These factors, where integrated in our model in aims to optimally replicate a real-life flight path of an SSA and Repeater drones.</p>
      </section>

      <section aria-labelledby="sec-3-1">
        <h3 id="sec-3-1" tabIndex={-1}>{sections[4][1]}</h3>
        <h4 id="sec-3-1-1" className="mt-6 font-semibold">2.1.1 Regions Susceptibility to Wildfires</h4>
        <p>We have prior information about the wildfire prone locations in Victoria, Australia and so we will assign a unit of measure of susceptibility to wildfires to different regions, ρ. Such that ρ ≥0.7, is considered very susceptible, 0.4 &lt; ρ &lt; 0.7 is considered moderately susceptible, and ρ ≤0.4 is low susceptibility to wildfires. Where ρ = frequency/period with the assumption that it is an annual period with 365 days, and the frequency is the number of complete days with wildfires burning. Then, not all the positions into the area S should be monitored at the same minimum rate. Therefore we will apply this probability to our model.</p>
        <h4 id="sec-3-1-2" className="mt-6 font-semibold">2.1.2 Using Heterogeneous Drones</h4>
        <p>Besides the quantity of the drones being used in different frequency wildfire areas, the quality of the drones is also considered in our model. In high frequency areas, we will use drones with more speed and longer duration hour so that it can cover more area in the same given time to determine whether there is wildfire in the location.</p>
        <h4 id="sec-3-1-3" className="mt-6 font-semibold">2.1.3 Synchronization of SSA drone</h4>
        <p>We note that the one-to-one (OTO) Decentralization algorithm uses the drones’ proximity to one another to ensure the synchronization of a drone and its neighboring drone’s movement so that they can pass on information when they meet. We make the assumption that the type of SSA drone used in a two given sub-regions of approximately similar ρ values is the same, since this model distributes a set of heterogeneous drones D randomly over a given area of interest (AOI).</p>
        <h4 id="sec-3-1-4" className="mt-6 font-semibold">2.1.4 Topography</h4>
        <p>For our model we assume the topography of the AOI to include two aspects:</p>
        <ol className="my-4 list-decimal pl-5">
          <li>Inclinations of the surface, such as mountains or buildings.</li>
          <li>Features of the land, in particular, the susceptibility of wildfire occurrence ρ</li>
        </ol>
        <p>Visual representation of the terrain in Victoria Australia to illustrate topographical factors affecting our model.</p>
        <figure id="fig-1">
          <div className={styles.pair}>
            <a href="/images/research/mcm2021/side.jpg">
              <Image src="/images/research/mcm2021/side.jpg" width={1600} height={1406} sizes="(min-width: 640px) 316px, 100vw" alt="Oblique terrain view of Victoria" />
            </a>
            <a href="/images/research/mcm2021/top.jpg">
              <Image src="/images/research/mcm2021/top.jpg" width={760} height={760} sizes="(min-width: 640px) 316px, 100vw" alt="Victoria terrain from above" />
            </a>
          </div>
          <figcaption>Figure 1: Victoria, Australia Topographical Image. (a) Side view. (b) Proximate top view.</figcaption>
        </figure>
        <h4 id="sec-3-1-5" className="mt-6 font-semibold">2.1.5 Heat Detection</h4>
        <p>Let ζ be the heat difference parameter of the SSA drone. We assume that ζ = 0 is the case of no critical change in thermal signatures, while ζ &gt; 0 means that this threshold is surpassed.</p>
        <h4 id="sec-3-1-6" className="mt-6 font-semibold">2.1.6 Wildfire Surface Area</h4>
        <p>To account for the surface area of a given wildfire event, we assume the images sent to the EOC by the SSA drone will provide enough information for the EOC to quickly construct a formula for any surface area that will be used in our algorithm to determine locations of the Repeater drones.</p>
        <h4 id="sec-3-1-7" className="mt-6 font-semibold">2.1.7 Flight Pathway</h4>
        <p>For modeling the pathway of drones such as SSA drones, the take-off component of the pathway has been disregarded in this article. SSA and Repeater drones required for such missions are typically larger in comparison and require a runway <a href="#ref-8">[8]</a>. We do not have information about the runway (incline, length), the time required takes to reach cruising altitude, or the point of cruising altitude. However, this portion of their flight is small in comparison to total flight distance, making it negligible.</p>
        <p><strong>Lifetime</strong> Our model uses drone self-conditioned distribution. Thus, we assume that their data link will notify the EOC when a new drone is needed to replace another in the system when recharging is needed.</p>
      </section>

      <section aria-labelledby="sec-3-2">
        <h3 id="sec-3-2" tabIndex={-1}>{sections[5][1]}</h3>
        <p>The general description of our model is as follows:</p>
        <ol className="my-4 list-decimal pl-5">
          <li>Construct the optimal pathway for the surveillance drone allocation in any given area using the CPP method. Hence we consider a heterogeneous case with factors including weather (wind in particular), topography elevation, and irregularity in the shape of the AOI.</li>
          <li>Modify the OTO Decentralized Technique to minimize the response time for wildfire containment by optimizing the data linkage between the SSA drone in region with detected fire, which we will denote <Formula tex="D_{f}" />, and the EOC.</li>
          <li>Develop the initial value problem with the boundary conditions identified by the sub-area of the detected wildfire. This is to optimize the positioning of the Repeater drones on the boundary of the affected area with relation to the rate of fire spread and fire containment.</li>
          <li>Modify the Decentralization Technique to optimize communication link through an optimized allocation of the Repeater drones by converting the allocation based on area occupied to a proximity measure along the surface area of the AOI.</li>
        </ol>
      </section>

      <section aria-labelledby="sec-4">
        <h2 id="sec-4" tabIndex={-1}>{sections[6][1]}</h2>
        <p>In any given AOI, regular or irregular, the surveillance of the area needs to be optimized. This means that the sweeping pathway of the patrolling drones or in our case, the SSA drones. We optimally allocate the SSA drones to survey this AOI by using a discritization method.</p>
      </section>

      <section aria-labelledby="sec-4-1">
        <h3 id="sec-4-1" tabIndex={-1}>{sections[7][1]}</h3>
        <p>Cabreira (et al.) devised the technique of Coverage Path Planning to optimize the routes for a drone to take while surveying within a target area. The target area is analyzed in pre-flight planning and decomposed into smaller cells varying in shapes.</p>
        <p>The decomposed cell and its shape will have a direct impact on flight patterns. Methods in the decomposition techniques such as cellular decomposition, grid-based decomposition, etc. are applied to reduce the ”concavities of complex areas” or to further subdivide the decomposed cells to improve survey efficiency and optimize coverage paths as seen in <a href="#fig-2">Figure 2a</a>. Using this concept of grid-based decomposition, we divided our AOI as seen in <a href="#fig-2">Figure 2b</a> <a href="#ref-9">[9]</a>.</p>
        <figure id="fig-2">
          <div className={styles.pair}>
            <a href="/images/research/mcm2021/route.jpg">
              <Image src="/images/research/mcm2021/route.jpg" width={698} height={466} sizes="(min-width: 640px) 316px, 100vw" alt="Coverage route through a survey area" />
            </a>
            <a href="/images/research/mcm2021/grid.jpg">
              <Image src="/images/research/mcm2021/grid.jpg" width={1600} height={900} sizes="(min-width: 640px) 316px, 100vw" alt="Grid cells covering the area of interest" />
            </a>
          </div>
          <figcaption>Figure 2: Decomposition of Area of Interest. (a) Optimizing drone route using a CPP method <a href="#ref-2">[2]</a>. (b) Grid-based subdivision of the AOI.</figcaption>
        </figure>
      </section>

      <section aria-labelledby="sec-4-2">
        <h3 id="sec-4-2" tabIndex={-1}>{sections[8][1]}</h3>
        <p>Acevedo (et al.) presented a decentralized algorithm for partitioning irregular areas during surveillance missions <a href="#ref-1">[1]</a>. This method can be graphically represented, as seen in <a href="#fig-3">Figure 3</a>. They used Homogeneous vehicles to distribute the sub-regions using a one-to-one coordination technique and explore adjacent areas. One-to-one coordination technique is beneficial because it helps the system to locate the information on location even when the coverage of the robots are not enough for the total coverage compared to total area. Moreover, because each drone can relay information from nearby neighbors, a decentralized approach has the edge over its robustness and dynamism, in a way that each drone can self-adapt to its sub-area efficiently. Thus, the system is able to complete the surveillance mission in the most effective manner.</p>
        <figure id="fig-3">
            <a href="/images/research/mcm2021/oto.jpg">
              <Image src="/images/research/mcm2021/oto.jpg" width={1364} height={808} sizes="(min-width: 528px) 480px, 100vw" alt="Decentralized division of the survey area" />
            </a>
          <figcaption>Figure 3: Area Optimization Through One-To-One Decentralization Method</figcaption>
        </figure>
        <p>The vehicles have a short range of communication and but must share information so the algorithm uses a sub-surface area method to equally distribute the paths over sub-region of equal range. This takes into consideration the area of the area of the surface and generates an interior subdivision scheme similar to it. In this way, the maximum area of each sub-region is less than or equal to the coverage range of the drones used.</p>
        <p>When surveying, a frequency-based approach is used, where the objective implies to optimize the time of revolution of the area coverage of each drone.</p>
        <h4 id="sec-4-2-1" className="mt-6 font-semibold">3.2.1 Original Algorithm For OTO Decentralization</h4>
        <p className="font-semibold">Algorithm</p>
        <pre className="my-4 overflow-x-auto border-y border-current/15 py-4 font-mono text-sm leading-6"><code>{`Di receives the whole area to cover and its grid cell position
Di computes the initial area division
Di initializes its own variables
Di generates its own coverage paths and starts to move
for all t do
  Di follows its own path
  if Di arrives to a link position then
    if it is a link position without neighbor then
      Di recomputes the link position
      Di generates its own coverage path
    else
      if Di does not meet its neighbor then
        Di waits a time Tw
        Di joins a portion of the neighbor Dj area to its own coverage area
        Di recomputes the link positions
        Di generates its own path
        if Neighbor area size is zero then
          Di labels this link position as without neighbor
        end if
      else
        Di receives information from neighbor Dj
        Di executes a share and divide function
        Di recomputes the common link position
        Di generates its own coverage path
      end if
    end if
  end if
end for`}</code></pre>
        <p>Where, <Formula tex="T_{w}" /> is the refresh time mentioned earlier.</p>
      </section>

      <section aria-labelledby="sec-5">
        <h2 id="sec-5" tabIndex={-1}>{sections[9][1]}</h2>
        <p>Our model is an optimization model that aims to minimize the number of drones needed from each of the SSA and Repeater drones by utilizing the OTO Decentralized Method <a href="#ref-1">[1]</a>. For the SSA drones, we determine the optimal area discritization for a set of heterogeneous SSA drones of a given area. For the Repeater drones, we modify the OTO decentralized method to determine the optimal discritization of the surface area of the sub-region that detected a wildfire. We can describe it simply as,</p>
        <div id="eq-1"><Formula display tex="T_S = T_{ssa} + T_r\tag{1}" /></div>
        <p>Where <Formula tex="T_{SSA}" /> is the minimized number of SSA drones and TR is the minimized number of Repeater drone. Both values will be determined in the following sections with the appropriate constraints.</p>
      </section>

      <section aria-labelledby="sec-5-1">
        <h3 id="sec-5-1" tabIndex={-1}>{sections[10][1]}</h3>
        <p>We consider an irregular area S ∈ ℝ² with a surface A which we want our SSA drones defined by <Formula tex="D := D_1, D_2, \ldots, D_N" /> to survey in a recurrent system to detect changes in thermal radiations over S and identify wildfires as they happen.</p>
        <p>At any given time t, our SSA drone <Formula tex="D_{i}" /> will be moving along the area S following a path with a ground speed <Formula tex="v_{i}" />(t) and the monitoring of an area defined by Jose Acevedo and her team <a href="#ref-1">[1]</a>, <Formula tex="C_{i}" />(t).</p>
        <div><Formula display tex="C_i(t) := r \in \mathbb{R}^2 : |r-r_i(t)| < c_i(t)" /></div>
        <p>where <Formula tex="r_{i}" />(t) ∈ ℝ² is the drone center projection on the plane z = 0 and <Formula tex="c_i(t) = z_i(t)\tan(\theta_i)" /> is the actual drone coverage range, with <Formula tex="z_{i}" />(t) as its altitude and <Formula tex="θ_{i}" /> as its angle of view. In our case we have differing <Formula tex="v_{i}" />(t)s in relation to the probability of wildfire index ρ we defined earlier. In their model they define the coverage speed, <Formula tex="a_{i}" />, as the area covered per second and approximated using:</p>
        <div id="eq-2"><Formula display tex="a_i(t) \approx 2c_i(t)v_i(t)\tag{2}" /></div>
        <p>We define our velocity function <Formula tex="v_{i}" />(t) by factoring in the wind speed and direction at a given time t <a href="#ref-3">[3]</a>.</p>
        <div id="eq-3"><Formula display tex="v_i(t) = \rho(v_a(t)\cos(\arcsin(\beta\sin(\psi_{WTA})) + (v_w(t)\cos(\psi_{WTA})))\tag{3}" /></div>
        <p>where <Formula tex="\psi_{WTA} = \psi_s - \psi_w" /> is the drone’s heading relative to the wind and is the difference of the sweep direction angle, <Formula tex="ψ_{s}" /> and the wind direction angle, <Formula tex="ψ_{w}" />. And <Formula tex="ρ_{i}" /> is the probability of susceptibility to wildfires of sub-region i. β is the ratio of wind speed to airspeed <Formula tex="\left(\frac{v_w(t)}{v_a(t)}\right)" />.</p>
        <p>We then use this method to partition the area S into N many non-overlapping sub-areas: <Formula tex="S : S_1 + S_2 + \ldots + S_N" />.</p>
        <p>The general idea is to figure out the area of each sub-region the SSA drone will survey to optimize the data linkage as can be seen in <a href="#fig-3">Figure 3</a> and area division based on the capabilities of each drone of the set of heterogeneous drones <Formula tex="D_{i}" /> and there corresponding coverage areas <Formula tex="A_{i}" />. Where <Formula tex="A_{i}" /> is initially described by:</p>
        <div id="eq-4"><Formula display tex="A_i = a_i^{max}\frac{A}{\sum_{j=1}^{N}a_i^{max}}\tag{4}" /></div>
        <p>where <Formula tex="a_i^{max} = \max\{a_i, i=1,2,\ldots,N\}" />.</p>
        <h4 id="sec-5-1-1" className="mt-6 font-semibold">4.1.1 After Optimal Transmission Distribution</h4>
        <p>Each SSA drone then re-configures its area to optimize coverage while minimizing surveillance overlapping with its neighboring SSA drone: Where <Formula tex="A_{i}" /> is then described by:</p>
        <div id="eq-5"><Formula display tex="A_i = a_i\frac{A(S_i+S_j)}{a_i+a_j}\tag{5}" /></div>
        <p>Such that once the difference between <Formula tex="A_{i}" /> at iteration t and iteration t + 1 is virtually zero the drone recognizes this region as its domain and terminates it change of path.</p>
        <h4 id="sec-5-1-2" className="mt-6 font-semibold">4.1.2 Total SSA Drones</h4>
        <p>Use the information for every SSA drone <Formula tex="D_{i}" /> to determine the total area coverage of all SSA drones, <Formula tex="A_{d}" />:</p>
        <div id="eq-6"><Formula display tex="A_d = \sum_{k=0}^{N} A_k\tag{6}" /></div>
        <p>where <Formula tex="A_{k}" /> is the area surveyed by drone <Formula tex="D_{k}" />.</p>
        <p>By this we can conclude that the number of SSA drones needed in a given area S is as follows:</p>
        <div id="eq-7"><Formula display tex="T_{ssa} = \frac{S}{A_d}\tag{7}" /></div>
      </section>

      <section aria-labelledby="sec-5-2">
        <h3 id="sec-5-2" tabIndex={-1}>{sections[11][1]}</h3>
        <p>In order to minimize the location and number of Repeater drones used during the event of a fire in a given sub-region or group of sub-regions, we recognize the fact that response to wildfires has one main objective: to contain and distinguish the fire. This suggests that the Boots-onthe-ground forward team will align themselves around the fire. Therefore, the Repeater drones will also surround the fire. We will split the pathway into two parts:</p>
        <ol className="my-4 list-decimal pl-5">
          <li>a straight path between the EOC and the region of the fire since it is the shortest distance to the fire</li>
          <li>over the surface area of the total region with fire. We can find this surface area <Formula tex="SA_{i}" /> by integrating the function describing surface A as follows:</li>
        </ol>
        <div><Formula display tex="\iint_D \sqrt{f_x^2+f_y^2+1}\,dA" /></div>
        <p>Where <Formula tex="D := \{(x,y)\in\mathbb{R}^2 : x_0 \le x \le x_N, y_0 \le y \le y_N\}" />. This model can be seen in <a href="#fig-4">Figure 4</a>.</p>
        <figure id="fig-4">
            <a href="/images/research/mcm2021/pathways.jpg">
              <Image src="/images/research/mcm2021/pathways.jpg" width={1600} height={900} sizes="(min-width: 528px) 480px, 100vw" alt="Relay drones connect the operations center to a ring of drones around a fire" />
            </a>
          <figcaption>Figure 4: Two Pathway Decentralization Over AOI</figcaption>
        </figure>
        <h4 id="sec-5-2-1" className="mt-6 font-semibold">4.2.1 Pathway 1</h4>
        <p>The first part of the pathway will use the distance formula:</p>
        <div id="eq-8"><Formula display tex="D = \sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}\tag{8}" /></div>
        <p>where the coordinates (<Formula tex="x_{1}" />, <Formula tex="y_{1}" />, <Formula tex="z_{1}" />) and (<Formula tex="x_{2}" />, <Formula tex="y_{2}" />, <Formula tex="z_{2}" />) are defined. The EOC is a fixed point since it is a fixed structure and the second coordinate is the point on the boundary of the fire such that it is the shortest distance to the EOC. We will assume that this coordinate is found using the SSA drone sensor since it will map the areas with increased thermal energy and the exact locations will be sent back to the EOC through our modified algorithm in <a href="#sec-5-2">section 4.2</a>. This is the grid cell position being mapped by the SSA drone.</p>
        <h4 id="sec-5-2-2" className="mt-6 font-semibold">4.2.2 Pathway 2</h4>
        <p>The second pathway is an optimized positioning so as to ensure proximity of each other to transmit information along that path to the EOC. We design this path using our modified algorithm Repeater Drone Lasso Distribution in <a href="#sec-6-2">section 5.2</a> by the boundary value problem we developed using the surface area <Formula tex="SA_{i}" />, fire growth rate <Formula tex="r_{g}" /> and fire containment rate <Formula tex="r_{c}" /> to construct the problem with boundary conditions of the rate of surface area growth <Formula tex="P^\prime_i(t)" /> and initial surface area. Dimensional analysis was also used to determined the problem P.</p>
        <p>Note that <Formula tex="0 \le SA_i \le SA_p" />. Hence, the minimum size of the fire is 0km where there is no fire, or <Formula tex="SA_{p}" /> which is the surface area of the entire AOI such that <Formula tex="SA=\{SA_1,SA_2,\ldots,SA_p\}" />. The rate ratio <Formula tex="\frac{r_g}{r_c}=P^\prime_i" />.</p>
        <p>We define our Boundary Value Problem (BVP) is as follows:</p>
        <div id="eq-9"><Formula display tex="\begin{cases}SA^\prime_0=\frac{SA_1}{SA_0}\\ SA_0=0,\quad SA^\prime_0=0\end{cases}\tag{9}" /></div>
        <p>This model would generate the first surface area. So we generalize this algorithm to:</p>
        <div id="eq-10"><Formula display tex="\begin{cases}SA^\prime_{i-1}=\frac{SA_i}{SA_{i-1}}\\ SA_{i-1}=SA_{i-1},\quad SA^\prime_{i-1}=SA^\prime_{i-1}\end{cases}\tag{10}" /></div>
        <p>Where the current surface area <Formula tex="SA_{i}" /> depends on previous <Formula tex="SA_{i-1}" /> and boundary conditions generated from <Formula tex="SA_{i-2}" />. It would go through this algorithm until <Formula tex="SA_{n}" /> = <Formula tex="SA_{p}" />.</p>
        <ul>
          <li>The solution to this BVP <Formula tex="SA_{i}" /> is the surface area size of which we want to place our Repeater drones along at.</li>
          <li>The <Formula tex="SA_{i+1}" /> only depends on <Formula tex="SA_{i}" /> hence our algorithm is really just following a Discrete-Time Markov Chain.</li>
          <li>The positions of the drones are constantly changing with the growth and decay of the size of the surface area to ensure they are always on the boundary of the given area.</li>
        </ul>
        <h4 id="sec-5-2-3" className="mt-6 font-semibold">4.2.3 After Repeater Drone Lasso Distribution</h4>
        <p>Each Repeater drone then re-configures its position to optimize communication buy maximizing surface area coverage of the region area surface area <Formula tex="SA_{i}" /> while minimizing surface area coverage overlapping with its neighboring Repeater drone: Where the point-coordinates of the position are then described by:</p>
        <div><Formula display tex="X_{i+1} = \frac{x_i+r_x}{SA(SA_i)+(SA_j+r_d)}" /></div>
        <div><Formula display tex="Y_{i+1} = \frac{y_i+r_y}{SA(SA_i)+(SA_j+r_d)}" /></div>
        <ul>
          <li>Where <Formula tex="x_{i}" /> and <Formula tex="y_{i}" /> are the initial coordinates chosen on the surface area boundary of the fire <Formula tex="SA_{i}" /> at time i. The x-coordinate uses the simple idea of horizontal stretches and compressions.</li>
          <li>Moreover, to ensure that the most efficient positioning of the Repeater drone is achieved, we place the drone’s boundary at the boundary of the surface area by adding its radius to the previous coordinate that the algorithm locates on the boundary of the fire as seen in the simplified representations in 2-dimensional and 3-dimensional space in <a href="#fig-5">Figure 5</a>.</li>
        </ul>
        <figure id="fig-5">
          <div className={styles.pair}>
            <a href="/images/research/mcm2021/perimeter.jpg">
              <Image src="/images/research/mcm2021/perimeter.jpg" width={1600} height={900} sizes="(min-width: 640px) 316px, 100vw" alt="Drones around the two-dimensional perimeter" />
            </a>
            <a href="/images/research/mcm2021/surface.jpg">
              <Image src="/images/research/mcm2021/surface.jpg" width={1600} height={900} sizes="(min-width: 640px) 316px, 100vw" alt="Drones positioned on a three-dimensional boundary" />
            </a>
          </div>
          <figcaption>Figure 5: Optimizing Positioning of Drone on Boundary in 2D and 3D. (a) Perimeter boundary. (b) Surface area boundary.</figcaption>
        </figure>
        <ul>
          <li>Note that the drone will move in a straight line inwards and outwards depending on the size of the fire to minimize time between each position change.</li>
        </ul>
        <p>The optimal elevation at a given time i + 1 is,</p>
        <div><Formula display tex="Z_{i+1} = \tan_{i\gamma}" /></div>
        <ul>
          <li>We assume that the reference point z = 0 is the center plane of the surface area with <Formula tex="z_{i}" /> as its altitude of the terrain and <Formula tex="\tan_{i\gamma}" /> is the normalized gradient <Formula tex="\lVert\nabla Z(X_i,Y_i)\rVert" />.</li>
        </ul>
        <p>Once elevation and values of ρ are accounted for, we can visualize the distribution using our code and the Fire Danger Index Map (<a href="#sec-12-1">Appendix 10.1</a>). We generate the initial distribution of drones on the Boundary <Formula tex="SA_{0}" /> as seen in <a href="#fig-6">Figure 6</a>. Note that the intensity of the thermal energy present in a given region increases as you go down the spectrum to the right.</p>
        <p>Furthermore, elevation of the ground affect the altitude of the drones. Thus, we represent the extent of its range capabilities in 3-Dimensional space in <a href="#fig-6">Figure 6</a> for a better visualization. Note that these figures are not to scale. The spherical coverage space demonstrated in <a href="#fig-6">Figure 6</a> is scaled up by a factor of 2.84 × 10⁴.</p>
        <figure id="fig-6">
          <div className={styles.pair}>
            <a href="/images/research/mcm2021/distribution.png">
              <Image src="/images/research/mcm2021/distribution.png" width={1574} height={1400} sizes="(min-width: 640px) 316px, 100vw" alt="Simulated repeater drone locations on a cylinder" />
            </a>
            <a href="/images/research/mcm2021/range.png">
              <Image src="/images/research/mcm2021/range.png" width={1526} height={1426} sizes="(min-width: 640px) 316px, 100vw" alt="Three-dimensional illustration of drone communication range" />
            </a>
          </div>
          <figcaption>Figure 6: Illustration of Repeater Drone Distribution and Range Capabilities. (a) Surface area of pathway 2. (b) Spherical range of drone <Formula tex="D_{i}" />.</figcaption>
        </figure>
        <h4 id="sec-5-2-4" className="mt-6 font-semibold">4.2.4 Total Number of Repeater drones</h4>
        <p>Upon to determine the optimal locations depending on terrain and size of fire, we use information from our Repeater Drone Lasso Distribution algorithm to determine the optimal number of drones to fit the surface area of a fire. So we have:</p>
        <div id="eq-11"><Formula display tex="T_r = \frac{D}{40}+\frac{SA_i}{\sum_{i=0}^N M_i}\tag{11}" /></div>
        <p>Where <Formula tex="M_{i}" /> is the surface area coverage determined by our algorithm.</p>
      </section>

      <section aria-labelledby="sec-6">
        <h2 id="sec-6" tabIndex={-1}>{sections[12][1]}</h2>
        <p>Although we modified the velocity function of the area coverage function to account for wind speed and direction. This model needs to also be modified to shorten the pathway from detection of fire to the EOC. Another modification will be made to the algorithm to use surface area of given region with detected fire, to optimize the distribution of the Repeater drones.</p>
      </section>

      <section aria-labelledby="sec-6-1">
        <h3 id="sec-6-1" tabIndex={-1}>{sections[13][1]}</h3>
        <p>When looking at the OTO Decentralized Algorithm, we noticed that it does not optimize the data link pathway when a given fire threat is detected. The transmission and receiving pathway needs to be optimized. Therefore, the algorithm needs to add a condition to direct all SSA drones to move in a straight line pathway of the shortest distance to the EOC when we have a <Formula tex="D_{f}" />. This algorithm can then be extended for cases of multiple fire detections. However, for the purposes of our paper, will will not extend the algorithm as it will derail from our focus. Therefore, once we have an AOI as in <a href="#fig-2">Figure 2</a> and we want to survey it, we will go through a modified decentralized method that takes into account fire detection and optimizes transmission of this information. We will refer to this algorithm as the ”Optimal Transmission Distribution”.</p>
        <p className="font-semibold">Algorithm</p>
        <pre className="my-4 overflow-x-auto border-y border-current/15 py-4 font-mono text-sm leading-6"><code>{`Di receives the whole area to cover and its grid cell position
Di computes the initial area division
Di initializes its own variables
Di generates its own coverage paths and starts to move
for all t do
  Di follows its own path
  if Di arrives to a link position then
    if it is a link position without neighbor then
      if Rbi coverage surface area overlaps with neighbor Rbj surface area coverage of μ ≤ 0.3 then
        Di recomputes the link position
        Di generates its own coverage path
      end if
    else
      if Di does not meet its neighbor then
        Di waits a time Tw
        Di joins a portion of the neighbor Dj area to its own coverage area
        Di recomputes the link positions
        Di generates its own path
        if Neighbor area size is zero then
          Di labels this link position as without neighbor
        end if
      else
        Di receives information from neighbor Dj
        Di executes a share and divide function
        if ζ > 0 then
          Di generates shortest distance on its bound to the EOC
        else
          Di recomputes the common link position
          Di generates its own coverage path
        end if
      end if
    end if
  end if
end for`}</code></pre>
        <p>Where ζ is the difference of thermal energy.</p>
      </section>

      <section aria-labelledby="sec-6-2">
        <h3 id="sec-6-2" tabIndex={-1}>{sections[14][1]}</h3>
        <p>Once the surface area information is received by <Formula tex="D_{f}" /> our Repeater drones will go through the modified OTO Decentralization method which we will refer to as the ”Repeater Drone Lasso Distribution” and represented in <a href="#fig-4">Figure 4</a> and optimize its boundary in <a href="#fig-7">Figure 7</a>.</p>
        <figure id="fig-7">
            <a href="/images/research/mcm2021/lasso.jpg">
              <Image src="/images/research/mcm2021/lasso.jpg" width={431} height={221} sizes="(min-width: 528px) 480px, 100vw" alt="Lasso pattern connecting the perimeter network to the ground station" />
            </a>
          <figcaption>Figure 7: Repeater Drone Lasso Distribution with Optimally Positioned Repeater Drones</figcaption>
        </figure>
        <h4 id="sec-6-2-1" className="mt-6 font-semibold">5.2.1 Key Factors</h4>
        <ul>
          <li>Surface Area Partition: The surface area P is divided into non-overlapping lines/pathways such that, P : <Formula tex="\{SA_1,SA_2,\ldots,SA_p\}" />.</li>
          <li>Repeater Drones in Surface Area: The set <Formula tex="R_s:\{R_{s1},R_{s2},\ldots,R_{sm}\}" /> is used here to describe the Repeater drones in the surface area of fire.</li>
          <li>Repeater Drones on D: The set <Formula tex="R_d:\{R_{d1},R_{d2},\ldots,R_{dl}\}" /> is used here to describe the Repeater drones on the shortest distance D. With these repeater drones, we describe their pathway as a vector in the direction of (<Formula tex="x_{2}" />, <Formula tex="y_{2}" />, <Formula tex="z_{2}" />), the point on the shortest path to the surface area plane. This is made with the assumption that the EOC is the reference point (0, 0, 0).</li>
          <li>Simultaneous Algorithms Both ”Algorithm for <Formula tex="R_{bi}" />” and ”Algorithm for <Formula tex="R_{si}" /> occur simultaneously.</li>
          <li>Less Movement: Since Repeater drones only need to position themselves to allow for optimal communication link between Boots-on-the-ground forward team and EOC. Therefore, unlike SSA drones that need continuous surveillance, it does not move unless the surface area size changes.</li>
          <li>Overlapping: We want to ensure that the overlapping of coverage areas of Repeater drones <Formula tex="R_{si}" /> and <Formula tex="R_{di}" /> and their neighboring Repeater drones <Formula tex="R_{sj}" /> and <Formula tex="R_{dj}" />, respectively, is low. Therefore we will assign the parameter <Formula tex="μ_{i}" /> to the degree of overlapping between two neighboring drones <Formula tex="R_{i}" /> and <Formula tex="R_{j}" />.</li>
          <li>Growing Surface Area: We have modified the algorithm to consider the lasso distribution as a two part way of the OTO decentralized technique where it takes into account a growing surface area SA such that the distance D will eventually be covered by this growing area, thereby decreasing the number of drones on the vector (x2i, y2j, z2k) as they shift SA to achieve a degree of overlapping μ ≤0.3</li>
          <li>Elevation: We note that the 5-Watts frequency of the handheld radios has a nominal range of 5 km over homogeneous terrain conditions; fairly flat and unobstructed land. However, drops to 2 km in heterogeneous terrain conditions; land with inconsistent and random increases and decreases in elevation. Therefore, we modify the algorithm to account for these heterogeneous conditions. There are three main cases:</li>
        </ul>
        <ol className="my-4 list-decimal pl-5">
          <li>Case 1 - Flat Terrain: This would mean that the drone’s maximum altitude is 5 + 20</li>
          <li>Case 2 - Elevated Terrain : This would mean that the drone’s maximum altitude is 2 + 20 + elevation</li>
          <li>Case 3 - Depressed Terrain : This would mean that the drone’s maximum altitude is 2 + 20 + depression where depression is a negative quantity.</li>
        </ol>
        <p>Repeater Drone Lasso Distribution Algorithm</p>
        <p className="font-semibold">Algorithm for Rbi</p>
        <pre className="my-4 overflow-x-auto border-y border-current/15 py-4 font-mono text-sm leading-6"><code>{`for all i do
  if rg > rc and SAi > SAr then
    EOC releases (SAi − SAr) / SAr many Rd drones
    Rdi receives the pathway vector (x2i, y2j, z2k) and length D to cover
    Rdi computes the initial vector length division
    Rdi initializes its own variables
    Rdi generates position on vector and starts to move
    for all t do
      Rbi follows a straight path
      if Rbi arrives to a link position then
        α = 1
        for all α = 1 do
          if tanᵢγ = 0 then
            zi = 20 + 5
          if tanᵢγ > 0 then
            zi = 20 + 2 + tanᵢγ
          end if
          if tanᵢγ < 0 then
            zi = 20 + 2 + tanᵢγ
          if it is a link position without neighbor then
            Rbi generates new unvisited position on vector
          else
            if Rbi coverage surface area overlaps with neighbor Rbj surface area coverage of μ ≤ 0.3 then
              Rbi recomputes the link positions into surface area SAi
              Rbi generates position in surface area SAi
            else
              if Neighbor area size is zero then
                Rbi labels this link position as without neighbor
              end if
            else
              Rbi receives information from neighbor Rbj
              Rbi executes a share and divide function
              Rbi recomputes the common link position
              Rbi generates position
            end if
          end if
        end if`}</code></pre>
        <p className="font-semibold">Algorithm for Rsi</p>
        <pre className="my-4 overflow-x-auto border-y border-current/15 py-4 font-mono text-sm leading-6"><code>{`Rsi receives the whole surface area SA0 to cover and its grid cell position
Rsi computes the initial surface area division
Rsi initializes its own variables
Rsi generates position on surface area and starts to move to it
for all t do
  Rsi follows a straight path
  if Rsi arrives to a link position then
    if it is a link position without neighbor then
      Rsi recomputes to generate new unvisited position on surface area
    else
      if Rsi coverage surface area overlaps with neighbor Rsj surface area coverage of μ ≤ 0.3 then
        Rsi recomputes to generate position
      else
        if Neighbor area size is zero then
          Rsi labels this link position as without neighbor
        end if
      else
        Rsi receives information from neighbor Rsj
        Rsi executes a share and divide function
        Rsi recomputes the common link position
        Rsi generates position
      end if
    end if
  end if
  SAnew = SAi
  SA0 = SAnew
end for
end for`}</code></pre>
        <ul>
          <li>Where the degree of overlapping μ is set to 30% as the upper percentile accuracy with less computational expense overlapping degree is in the range of 30 −40.</li>
          <li>Where <Formula tex="SA_{new}" /> is the <Formula tex="S_{i}" /> found by our BVP. Therefore, the algorithm accepts an initial <Formula tex="SA_{0}" /> which the <Formula tex="R_{bi}" /> drone receives. Then the <Formula tex="SA_{0}" /> become that which was found by our BVP.</li>
        </ul>
      </section>

      <section aria-labelledby="sec-7">
        <h2 id="sec-7" tabIndex={-1}>{sections[15][1]}</h2>
      </section>

      <section aria-labelledby="sec-7-1">
        <h3 id="sec-7-1" tabIndex={-1}>{sections[16][1]}</h3>
        <p>In simulating our model to the Victorian terrain and wildfire frequency:</p>
        <ol className="my-4 list-decimal pl-5">
          <li>SSA Drones: We defined the fixed and variable parameters as well as functions of the AOI: Fixed and Variable Parameters: ρ, ζ, ψ, μ, θS and drone range radius. We also fixed their velocities for algorithm efficiency and simplicity. Functions: <Formula tex="D_{i}" />, <Formula tex="C_{i}" />, <Formula tex="a_{i}" />, <Formula tex="A_{i}" />.</li>
          <li>Repeater Drones: We defined the fixed and variable parameters of the SA and D: We defined our algorithm over a polar coordinate system using our given θ. We then simulated the results over a predefined polar coordinate surface using a random S. This is illustrated below in <a href="#fig-8">Figure 8</a>.</li>
        </ol>
        <figure id="fig-8">
            <a href="/images/research/mcm2021/polar.png">
              <Image src="/images/research/mcm2021/polar.png" width={1324} height={1298} sizes="(min-width: 528px) 480px, 100vw" alt="Simulated coverage areas and drone positions on a polar surface" />
            </a>
          <figcaption>Figure 8: Simulated Optimal Transmission Distribution Over Polar Surface</figcaption>
        </figure>
        <p>Fixed and Variable Parameters: ζ and drone range radius. Variable: <Formula tex="Z_i" />, <Formula tex="C_{i}" />, <Formula tex="a_{i}" />, <Formula tex="A_{i}" />, <Formula tex="X_{i+1}" />, <Formula tex="Y_{i+1}" />, <Formula tex="Z_{i+1}" />. We first examined the resulting distribution on a 3-D grid with no terrain as in <a href="#fig-9">Figure 9</a>, we then utilized our algorithm algorithm and placed the position points it generated over a given mountainous terrain, and in particular, Mount Bogong’s elevation of 1.986km as illustrated in <a href="#fig-9">Figure 9</a>. Meanwhile maintaining a safe distance from a projected fire.</p>
        <figure id="fig-9">
          <div className={styles.pair}>
            <a href="/images/research/mcm2021/flat.png">
              <Image src="/images/research/mcm2021/flat.png" width={1314} height={1212} sizes="(min-width: 640px) 316px, 100vw" alt="Repeater drones on a grid without terrain" />
            </a>
            <a href="/images/research/mcm2021/bogong.png">
              <Image src="/images/research/mcm2021/bogong.png" width={926} height={926} sizes="(min-width: 640px) 316px, 100vw" alt="Repeater drones distributed over Mount Bogong" />
            </a>
          </div>
          <figcaption>Figure 9: Drone Distribution Over a Heterogeneous Terrain Using Repeated Drone Lasso Method. (a) Repeater drones on a flat grid. (b) Repeater drones over Mount Bogong.</figcaption>
        </figure>
      </section>

      <section aria-labelledby="sec-8">
        <h2 id="sec-8" tabIndex={-1}>{sections[17][1]}</h2>
      </section>

      <section aria-labelledby="sec-8-1">
        <h3 id="sec-8-1" tabIndex={-1}>{sections[18][1]}</h3>
        <p>Our model uses the frequency of fires occurring in a specific region over a year to determine degree of wildfire susceptibility ρ. This creates a slightly skewed approximation of the necessary number SSA drones with higher area coverage per second <Formula tex="a_{i}" />, thereby increasing our cost. Different seasons will have different ρ values, allowing for a better approximation of drones per season. This would require a run-through of our Optimal Transmission Distribution algorithm for every significant change in ρ in every sub-region, not to mention the random overlapping of ρ values with the randomly generated set of sub-region A. This make it computationally expensive. Therefore, a future modification to the random generation of sub-regions or a seasonal algorithm would greatly improve results.</p>
      </section>

      <section aria-labelledby="sec-8-2">
        <h3 id="sec-8-2" tabIndex={-1}>{sections[19][1]}</h3>
        <p>We define the parameter ξ as the threshold distance to flames before it is in a compromising altitude. However, to ensure Repeater drone is in range to ground at any given time i we constrain it to <Formula tex="\tan_{i\gamma}" /> + ξ ≤Zi ≤20.</p>
        <p>The boundary <Formula tex="SA_{i}" /> and Ric to be the center of a Repeater drone’s communication range which is essentially (<Formula tex="X_{t}" />, <Formula tex="Y_{t}" />, <Formula tex="Z_{t}" />). This would be optimal position of the drone such that the drone is centered on the edge of <Formula tex="A_{i}" /> and decreasing the data linkage pathway distance to the EOC as seen in <a href="#fig-7">Figure 7</a>.</p>
      </section>

      <section aria-labelledby="sec-8-3">
        <h3 id="sec-8-3" tabIndex={-1}>{sections[20][1]}</h3>
        <p>Our model assumes that the EOCs will be located optimally to ensure full coverage of AOI is achieved. To be efficient it would limit the distance traveled by the SSA drone before it reaches any boundary of <Formula tex="A_{i}" /> is minimal to ensure it makes optimal use of it lifetime. Our model does not position the EOCs in these optimal locations. Therefore, a future modeling of this problem may include this factor with a gathering of route options, topography, and degree of wildfire susceptibility. Although, placing the drones in such an arrangement would shorten the distance to the EOC (as the entire communication stream would be shifted towards the EOC by a factor of r, where r is the radius of the drones communication range), this would place the drone in positions where they would be susceptible to heat damage and other varying uncertainties. This poses a great risk to the entire operation. If a single drone is at risk, then the link of communication can be broken, which ultimately can induce greater risk for the personnel on the ground. Thus, taking this risk into account, it would in our best interest to place the drones outside A such that the circumference of the communication range is tangent to A.</p>
      </section>

      <section aria-labelledby="sec-9">
        <h2 id="sec-9" tabIndex={-1}>{sections[21][1]}</h2>
        <p>The Australian wildfires of 2019 were nothing short of catastrophic with a burn coverage of approximately 19 million hectors <a href="#ref-7">[7]</a>. There are many factors that caused the wildfire, but the main factor is global warming. Therefore, in developing the model, we ensured that the algorithm can be modified and extended to accommodate future extreme fire events occurring over the next decade. With rising temperatures, more moisture from the ground evaporates, causing an increased drying out the soil, making vegetation more flammable <a href="#ref-4">[4]</a>. Due to Australia’s long history with wildfires <a href="#ref-7">[7]</a>, it was only natural to assume wildfire events will happen more frequently with the rapid rise of temperatures. As a result, there will be a higher need for modeling drone surveillance and maximizing front-line communication range.</p>
      </section>

      <section aria-labelledby="sec-9-1">
        <h3 id="sec-9-1" tabIndex={-1}>{sections[22][1]}</h3>
        <ul>
          <li>SSA Drones: As mentioned in the previous section, with the change in climate the state of our topography changes, the degree of wildfire susceptibility ρ increases. This would result in a higher demand for more frequent surveillance, and thus more capable SSA drone. Thereby, increasing our cost.</li>
          <li>Repeater Drones: Moreover, the events of wildfires are expected to be larger and more intense, covering more surface area . Additionally, when assuming that the fire containment methods remain constant while rate of growth increases, this will increase the fire size. Consequently, we will need a larger number of Repeater drones needed, which means cost will increase accordingly.</li>
        </ul>
      </section>

      <section aria-labelledby="sec-9-2">
        <h3 id="sec-9-2" tabIndex={-1}>{sections[23][1]}</h3>
        <ul>
          <li>Multiple Simultaneous Fires: The increased number of wildfires will suggest an increase in the number of needed Repeater drone systems. Furthermore, one of the major factors of rapid spread of wildfires in Australia is the dense and unreachable conservation areas with no accessible route options. This would suggest a need for an adapted version of our area partition to optimize sub-regions in a more accessible route. Consequently, this modification to the Repeater Drone Lasso Distribution algorithm will make the detection time to response time much smaller.</li>
        </ul>
      </section>

      <section aria-labelledby="sec-11">
        <h2 id="sec-11" tabIndex={-1}>{sections[24][1]}</h2>
        <p>Our approach to modeling this problem was to break it down into two main categories:</p>
        <ol className="my-4 list-decimal pl-5">
          <li>Constructing Optimal Pathway For Maximum Area and Surface Area Coverage</li>
          <li>Constructing Optimal Distribution For Continuous Sharing</li>
        </ol>
        <p>With economical factors in mind, constructing the optimal drone path reduces operational expenses while in surveying fire-prone regions. We are looking to maximize the survey area within the area of interest and at the same time minimize the number of drones. Increasing the likelihood of early detection in an unexpected wildfire would improve the chances of containing the spread. Utilizing the modified Decentralized Coverage Path Planning Method which applies cellular decomposition to subdivide drone coverage regions such that flight paths could be planned in relation to the shape of the cells for optimal coverage over the area of interest. Furthermore, the OTO Decentralization algorithm based on the proximity measures interlinks the drone paths as information is being exchanged, broadening coverage from a single drone to the entire network of drones. In the case where a fire is detected, the Lasso distribution of Repeater drones are deployed to the fire. We devised this position arrangement in our algorithm considering the optimal location for the drones to be positioned around the perimeter of the fire, in consideration of uncontrolled variables such as the growth rate of fire and time dependencies. Ensuring the stream communication of the front-liners is vital in fighting natural disasters and the collaboration between humans and drones should collaborate in a state of commercialism. This process can be effective in real life situations if all underlying factors are considered. This model is adaptive to any region as long as the metrics can be collected and the resources can be applied.</p>
      </section>

      <section aria-labelledby="sec-12">
        <h2 id="sec-12" tabIndex={-1}>{sections[25][1]}</h2>
      </section>

      <section aria-labelledby="sec-12-1">
        <h3 id="sec-12-1" tabIndex={-1}>{sections[26][1]}</h3>
        <figure id="fig-index">
            <a href="/images/research/mcm2021/fire-index.jpg">
              <Image src="/images/research/mcm2021/fire-index.jpg" width={1600} height={900} sizes="(min-width: 528px) 480px, 100vw" alt="Two maps comparing the fire danger index across Victoria" />
            </a>
          <figcaption>Fire Danger Index</figcaption>
        </figure>
      </section>

      <section id="sec-2" aria-labelledby="sec-12-2">
        <h3 id="sec-12-2" tabIndex={-1}>{sections[27][1]}</h3>
        <ul>
          <li>“Boots-on-the-ground” Forward Teams: Front-line firefighters that are physically at the location of action who are trained to control a fire event and immediately respond in rapidly changing situations.</li>
          <li>Emergency Operations Center (EOC): The central command and control point for emergency related operations and activities; requests for activation and deployment of resources (personnel or equipment). A mobile EOC can be deployed near the site of an emergency.</li>
          <li>Repeater: An unattended radio transceiver that automatically rebroadcasts a received signal at high power on a nearby frequency (±600kHz (0.6 MHz) for VHF and ±5MHz for UHF) or on an adjacent channel.</li>
          <li>Situational Awareness: The perception of the current elements of an event, understanding their significance, and extrapolating their status to the near future; In other words, the knowledge and understanding of what is going on around you.</li>
          <li>Surveillance: The systematic collection and analysis of data, and the sharing of those data to others who can act upon that information.</li>
          <li>Surveillance, Safety Awareness (SSA) Drones: Drones used to monitor and report data from wearable devices (location beacons) on front-line personnel to the EOC. These drones are equipped with cameras capable of capturing thermal imaging and high resolution images as well as sensors that transmit information.</li>
          <li>Repeater drones: Hovering drones carrying repeaters and are used to dramatically extend the range of low power radios on the front lines.</li>
          <li>Topography: The topography of an area could refer to two qualities: the surface forms and features themselves as seen in our graphic replication of the Australian terrain in <a href="#fig-1">Figure 1</a>.</li>
        </ul>
      </section>

      <section aria-labelledby="references">
        <h2 id="references" tabIndex={-1}>{sections[28][1]}</h2>
        <ol className={styles.references}>
          <li id="ref-1">[1] et. al. Acevedo, J.J. One-to-one coordination algorithm for decentralized area partition in surveillance missions with a team of aerial robots, 2014.</li>
          <li id="ref-2">[2] S. Betschart. Drones for agriculture knowledge sharing day.</li>
          <li id="ref-3">[3] et. al. Coombes, M. Optimal polygon decomposition for uav survey coverage path planning in wind, 2018.</li>
          <li id="ref-4">[4] Environmental Defense Fund. Australia fires: A visual guide to the bushfire crisis.</li>
          <li id="ref-5">[5] Australian Government. Maximum fire danger index maps.</li>
          <li id="ref-6">[6] BBC news. Australia fires: A visual guide to the bushfire crisis.</li>
          <li id="ref-7">[7] et. al. Richards, L. Australia fires: A visual guide to the bushfire crisis.</li>
          <li id="ref-8">[8] 911 security. Drone capabilities - endurance and range.</li>
          <li id="ref-9">[9] et. al. Tauã M. Survey on coverage path planning with unmanned aerial vehicles, 2019.</li>
        </ol>
      </section>
    </ResearchPaper>
  );
}
