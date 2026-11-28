export const categories = ['All Uniforms', 'School & College', 'Factory Workwear', 'Security & Corporate'] as const
export type ProductCategory = (typeof categories)[number]
export type Product = { name: string; description: string; category: Exclude<ProductCategory, 'All Uniforms'>; image: string; fabric: string }

import schoolUniforms from '../assets/pakistani-school-uniforms.jpg'
import workwearUniform from '../assets/workwear-uniform.jpg'
import securityUniform from '../assets/security-uniform.jpg'
import corporateUniform from '../assets/corporate-uniform.jpg'

const pexels = (id: string) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`

export const products: Product[] = [
  { name: 'School Uniform Sets', description: 'Coordinated essentials for schools and colleges.', category: 'School & College', image: schoolUniforms, fabric: 'Discuss fabric options' },
  { name: 'Factory Workwear', description: 'Workwear solutions for factory teams.', category: 'Factory Workwear', image: workwearUniform, fabric: 'Discuss workwear fabrics' },
  { name: 'Security Uniforms', description: 'A coordinated look for security personnel.', category: 'Security & Corporate', image: securityUniform, fabric: 'Discuss fabric options' },
  { name: 'School Blazers', description: 'A polished layer for formal school uniforms.', category: 'School & College', image: schoolUniforms, fabric: 'Discuss fabric options' },
  { name: 'School Shirts', description: 'Everyday essentials for a smart, polished look.', category: 'School & College', image: pexels('18627614'), fabric: 'Discuss fabric options' },
  { name: 'School Trousers', description: 'Practical styles for the school day.', category: 'School & College', image: pexels('15799683'), fabric: 'Discuss fabric options' },
  { name: 'School Skirts', description: 'Practical uniform styles for everyday wear.', category: 'School & College', image: schoolUniforms, fabric: 'Discuss fabric options' },
  { name: 'School Sweaters', description: 'Comfortable layers for cooler school days.', category: 'School & College', image: pexels('11541395'), fabric: 'Discuss knit options' },
  { name: 'School Ties', description: 'A finishing touch for a complete uniform.', category: 'School & College', image: schoolUniforms, fabric: 'Discuss fabric options' },
  { name: 'School Socks', description: 'Everyday uniform essentials for students.', category: 'School & College', image: pexels('5746084'), fabric: 'Discuss material options' },
  { name: 'School Belts', description: 'Practical accessories to complete the look.', category: 'School & College', image: pexels('38053161'), fabric: 'Discuss material options' },
  { name: 'Sports Uniforms', description: 'Comfortable clothing for active school days.', category: 'School & College', image: schoolUniforms, fabric: 'Discuss fabric options' },
  { name: 'School Tracksuits', description: 'Easy-to-wear layers for activities and sport.', category: 'School & College', image: schoolUniforms, fabric: 'Discuss fabric options' },
  { name: 'School Accessories', description: 'Thoughtful additions to the everyday uniform.', category: 'School & College', image: schoolUniforms, fabric: 'Discuss material options' },
  { name: 'Corporate Uniforms', description: 'A professional look tailored to your team.', category: 'Security & Corporate', image: corporateUniform, fabric: 'Discuss fabric options' },
]
